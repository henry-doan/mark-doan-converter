import { forwardRef, useEffect } from 'react';
import hljs from 'highlight.js';

const HLJS_LIGHT = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github.min.css';
const HLJS_DARK = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css';

const Preview = forwardRef(({ html, isDark }, ref) => {

  // Swap highlight.js theme when dark mode changes
  useEffect(() => {
    const id = 'hljs-theme';
    let link = document.getElementById(id);
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = isDark ? HLJS_DARK : HLJS_LIGHT;
  }, [isDark]);

  // Highlight code blocks and fix link targets after each render
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    el.querySelectorAll('pre code').forEach((block) => {
      try { hljs.highlightElement(block); } catch (_) {}
    });
    el.querySelectorAll('a[href]').forEach((a) => {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    });
  }, [html]); // ref is a stable RefObject — intentionally omitted from deps

  return (
    <div
      ref={ref}
      className="flex-1 overflow-auto bg-warm-bg dark:bg-dark-panel"
    >
      <article
        className="md-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
});

Preview.displayName = 'Preview';

export default Preview;
