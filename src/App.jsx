import { useState, useCallback, useRef, useEffect } from 'react';
import Header from './components/Header.jsx';
import Editor from './components/Editor.jsx';
import Preview from './components/Preview.jsx';
import HtmlSource from './components/HtmlSource.jsx';
import Footer from './components/Footer.jsx';
import Divider from './components/Divider.jsx';
import { useMarkdown } from './hooks/useMarkdown.js';
import { useStats } from './hooks/useStats.js';
import { SAMPLE } from './sample.js';
import { download, buildStandaloneHtml } from './utils/download.js';
import { textToMarkdown, hasStructuralMarkdown } from './utils/textToMarkdown.js';

const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css';
const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css';

const fallbackCopy = (text, done) => {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (_) {}
  document.body.removeChild(ta);
  done();
};

const App = () => {
  const [md, setMd] = useState(SAMPLE);
  const [view, setView] = useState('split');
  const [theme, setTheme] = useState('light');
  const [sync, setSync] = useState(true);
  const [ratio, setRatio] = useState(0.5);
  const [copied, setCopied] = useState(false);
  const [converted, setConverted] = useState(false);

  const editorRef = useRef(null);
  const previewRef = useRef(null);
  const splitRef = useRef(null);

  const html = useMarkdown(md);
  const stats = useStats(md);
  const isDark = theme === 'dark';

  // Toggle Tailwind dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const onEditorScroll = useCallback(() => {
    if (!sync) return;
    const e = editorRef.current;
    const p = previewRef.current;
    if (!e || !p) return;
    const denom = e.scrollHeight - e.clientHeight;
    if (denom <= 0) return;
    p.scrollTop = (e.scrollTop / denom) * (p.scrollHeight - p.clientHeight);
  }, [sync]);

  const startDrag = useCallback((e) => {
    e.preventDefault();
    const rect = splitRef.current.getBoundingClientRect();
    const onMove = (ev) => {
      const r = (ev.clientX - rect.left) / rect.width;
      setRatio(Math.max(0.2, Math.min(0.8, r)));
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, []);

  const copyHtml = useCallback(() => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(html).then(done).catch(() => fallbackCopy(html, done));
    } else {
      fallbackCopy(html, done);
    }
  }, [html]);

  const convertText = useCallback(() => {
    setMd((current) => textToMarkdown(current));
    setConverted(true);
    setTimeout(() => setConverted(false), 1400);
  }, []);

  const handlePaste = useCallback((e) => {
    const pastedText = e.clipboardData?.getData('text/plain');
    if (!pastedText) return;

    const converted = textToMarkdown(pastedText);
    // Only intercept if the conversion produced structural markdown (headings/lists/code)
    if (converted === pastedText || !hasStructuralMarkdown(converted)) return;

    e.preventDefault();

    const textarea = editorRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    setMd((current) => current.slice(0, start) + converted + current.slice(end));

    // Restore cursor to end of inserted text after React re-renders
    requestAnimationFrame(() => {
      if (editorRef.current) {
        const pos = start + converted.length;
        editorRef.current.selectionStart = editorRef.current.selectionEnd = pos;
      }
    });
  }, []);

  const downloadMd = useCallback(() => {
    download(md, 'document.md', 'text/markdown');
  }, [md]);

  const downloadHtml = useCallback(() => {
    const doc = buildStandaloneHtml(html, theme, isDark ? HLJS_DARK : HLJS_LIGHT);
    download(doc, 'document.html', 'text/html');
  }, [html, theme, isDark]);

  return (
    <div className="fixed inset-0 flex flex-col bg-warm-bg dark:bg-dark-bg text-warm-ink dark:text-dark-text font-display overflow-hidden">
      <Header
        view={view}
        setView={setView}
        isDark={isDark}
        toggleTheme={toggleTheme}
        sync={sync}
        setSync={setSync}
        copied={copied}
        copyHtml={copyHtml}
        converted={converted}
        convertText={convertText}
        downloadMd={downloadMd}
        downloadHtml={downloadHtml}
      />

      <main className="flex-1 flex min-h-0">
        {view === 'html' ? (
          <HtmlSource html={html} />
        ) : (
          <div className="flex-1 flex min-h-0" ref={splitRef}>
            {view === 'split' && (
              <>
                <Editor
                  ref={editorRef}
                  value={md}
                  onChange={setMd}
                  onScroll={onEditorScroll}
                  onPaste={handlePaste}
                  ratio={ratio}
                />
                <Divider onMouseDown={startDrag} />
              </>
            )}
            <Preview ref={previewRef} html={html} isDark={isDark} />
          </div>
        )}
      </main>

      <Footer stats={stats} />
    </div>
  );
};

export default App;
