const TITLE_MINORS = new Set(['a','an','the','and','but','or','for','nor','on','at','to','by','in','of','up','as','is','it','vs','via']);

// Common sentence-starter words that shouldn't become headings
const SENTENCE_STARTER = /^(the|a|an|this|that|these|those|it|they|we|i|he|she|there|here|when|where|how|what|why|who|if|then|now|also|but|and|or|so)\s/i;

function toTitleCase(str) {
  return str.split(/\s+/).map((word, idx) => {
    const letters = word.replace(/[^a-zA-Z]/g, '');
    const lower = word.toLowerCase();
    const clean = lower.replace(/[^a-z]/g, '');
    // Minor words (lowercase unless first)
    if (idx > 0 && TITLE_MINORS.has(clean)) return lower;
    // Short all-caps words are likely acronyms — keep them
    if (letters.length >= 2 && letters.length <= 5 && letters === letters.toUpperCase()) return word;
    // Title-case everything else
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}

function processInline(line) {
  // Wrap bare URLs in markdown links; pass through already-wrapped ones
  return line.replace(
    /\[([^\]]*)\]\(([^)]+)\)|https?:\/\/[^\s<>)"'\]]+/g,
    (match, text) => text !== undefined ? match : `[${match}](${match})`
  );
}

export function textToMarkdown(text) {
  const lines = text.split('\n');
  const result = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();
    const prevTrimmed = (lines[i - 1] ?? '').trim();
    const nextTrimmed = (lines[i + 1] ?? '').trim();

    // Pass through already-markdown block constructs
    if (
      /^#{1,6} /.test(trimmed) ||
      /^>/.test(trimmed) ||
      /^```/.test(trimmed) ||
      /^\[.+\]:\s/.test(trimmed)
    ) {
      result.push(raw);
      i++;
      continue;
    }

    // Setext heading: line followed by ===
    if (nextTrimmed.match(/^={3,}$/) && trimmed.length > 0) {
      result.push(`# ${trimmed}`);
      i += 2;
      continue;
    }

    // Setext heading: line followed by --- (not a standalone HR)
    if (nextTrimmed.match(/^-{3,}$/) && trimmed.length > 0 && !/^[-=*_]{3,}$/.test(trimmed)) {
      result.push(`## ${trimmed}`);
      i += 2;
      continue;
    }

    // Horizontal rule (standalone line of repeated dashes/equals/asterisks)
    if (/^[-=*_]{3,}$/.test(trimmed) && new Set(trimmed.split('')).size === 1) {
      result.push('---');
      i++;
      continue;
    }

    // ALL CAPS heading detection
    if (
      trimmed.length >= 3 &&
      trimmed.length <= 60 &&
      /[A-Z]{2,}/.test(trimmed) &&
      trimmed === trimmed.toUpperCase() &&
      !/^[>*#`|~\-]/.test(trimmed) &&
      !/^\d+[.)]\s/.test(trimmed) &&
      trimmed.split(/\s+/).length <= 8
    ) {
      result.push(`## ${toTitleCase(trimmed)}`);
      i++;
      continue;
    }

    // Short standalone title-like line surrounded by blank lines (or at start/end)
    if (
      trimmed.length >= 2 &&
      trimmed.length <= 60 &&
      trimmed.split(/\s+/).length <= 7 &&
      /^[A-Z]/.test(trimmed) &&
      !/[.?!]$/.test(trimmed) &&
      !/,/.test(trimmed) &&
      !/^[>*#`|~\-]/.test(trimmed) &&
      !/^\d+[.)]\s/.test(trimmed) &&
      !SENTENCE_STARTER.test(trimmed) &&
      prevTrimmed === '' &&
      nextTrimmed === ''
    ) {
      result.push(`## ${trimmed}`);
      i++;
      continue;
    }

    // Colon-terminated intro line followed by 2+ short lines → list
    if (trimmed.endsWith(':') && trimmed.length > 1) {
      let j = i + 1;
      // Skip optional blank line between intro and items
      while (j < lines.length && lines[j].trim() === '') j++;

      const candidates = [];
      while (j < lines.length) {
        const cand = lines[j].trim();
        if (cand === '') break;
        if (cand.length > 120) break;
        if (/^[-*+•·→►▪▸▶◦‣⁃]\s/.test(cand)) break; // already a list
        if (/^\d+[.)]\s/.test(cand)) break;
        if (/^#{1,6} /.test(cand)) break;
        candidates.push({ idx: j, text: cand });
        j++;
      }

      if (candidates.length >= 2) {
        result.push(processInline(trimmed));
        i++;
        // Preserve blank line between intro and items if it was there
        while (i < lines.length && lines[i].trim() === '') {
          result.push('');
          i++;
        }
        for (const { text } of candidates) {
          result.push(`- ${processInline(text)}`);
          i++;
        }
        continue;
      }
    }

    // Ordered list: 1. or 1) style
    if (/^\d+[.)]\s+/.test(trimmed)) {
      result.push(trimmed.replace(/^(\d+)[.)]\s+/, '$1. '));
      i++;
      continue;
    }

    // Already-markdown unordered list (-, *, +) — pass through
    if (/^[-*+]\s/.test(trimmed)) {
      result.push(raw);
      i++;
      continue;
    }

    // Unicode/typographic bullets → markdown list
    if (/^[•·→►▪▸▶◦‣⁃]\s+/.test(trimmed)) {
      result.push(`- ${trimmed.replace(/^[•·→►▪▸▶◦‣⁃]\s+/, '')}`);
      i++;
      continue;
    }

    // Indented code block (4+ leading spaces)
    if (/^ {4}/.test(raw) && trimmed.length > 0) {
      const codeLines = [];
      while (i < lines.length && (/^ {4}/.test(lines[i]) || lines[i].trim() === '')) {
        codeLines.push(lines[i].replace(/^ {4}/, ''));
        i++;
      }
      while (codeLines.length && codeLines[codeLines.length - 1].trim() === '') codeLines.pop();
      if (codeLines.length > 0) {
        result.push('```');
        result.push(...codeLines);
        result.push('```');
      }
      continue;
    }

    // Regular line or blank
    result.push(trimmed.length > 0 ? processInline(trimmed) : '');
    i++;
  }

  return result.join('\n');
}

// Returns true if the conversion found structural markdown (headings, lists, code)
// Used to decide whether to intercept a paste event
export function hasStructuralMarkdown(converted) {
  return /^#{1,6} /m.test(converted) ||
    /^- /m.test(converted) ||
    /^\d+\. /m.test(converted) ||
    /^```/m.test(converted);
}
