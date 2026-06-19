export const download = (content, name, type) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
};

const STANDALONE_CSS = `body{margin:0;background:#f3f2ee}
.md{padding:40px;max-width:820px;margin:0 auto;font-family:Georgia,'Source Serif 4',serif;font-size:17px;line-height:1.72;color:#23211d}
.md.dark{color:#d4d0c8;background:#15171a}
.md h1,.md h2,.md h3,.md h4{font-family:system-ui,sans-serif;line-height:1.25;margin:1.6em 0 .6em;font-weight:700}
.md h1{font-size:2em;border-bottom:2px solid #d2cdbf;padding-bottom:.3em}
.md h2{font-size:1.5em;border-bottom:1px solid #e2ded4;padding-bottom:.25em}
.md h3{font-size:1.22em}
.md a{color:#2f5fd0}
.md blockquote{margin:1em 0;padding:.4em 1.1em;border-left:4px solid #2f5fd0;background:rgba(47,95,208,.05)}
.md code{font-family:ui-monospace,monospace;font-size:.86em;background:rgba(120,110,90,.13);padding:.15em .4em;border-radius:5px}
.md pre{margin:1.1em 0;border-radius:10px;overflow:auto;border:1px solid #e2ded4}
.md pre code{display:block;padding:15px 17px;background:transparent}
.md table{border-collapse:collapse;margin:1.1em 0;width:100%}
.md th,.md td{border:1px solid #d2cdbf;padding:8px 12px;text-align:left}
.md th{background:rgba(120,110,90,.08)}
.md img{max-width:100%}`;

export const buildStandaloneHtml = (html, theme, hljsHref) =>
  `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Document</title>
<link rel="stylesheet" href="${hljsHref}">
<style>${STANDALONE_CSS}</style>
</head>
<body><article class="md ${theme}">${html}</article></body>
</html>`;
