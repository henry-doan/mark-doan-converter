import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({ gfm: true, breaks: false });

export const useMarkdown = (md) => {
  return useMemo(() => {
    try {
      return DOMPurify.sanitize(marked.parse(md));
    } catch (e) {
      return `<p style="color:#c00">Render error: ${e.message}</p>`;
    }
  }, [md]);
};
