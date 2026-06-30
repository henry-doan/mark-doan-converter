import { memo } from 'react';

const BTN = 'text-xs font-medium border border-warm-line2 dark:border-dark-border bg-warm-panel dark:bg-dark-panel text-warm-ink dark:text-dark-text rounded-lg px-3 py-1.5 hover:border-accent dark:hover:border-accent transition-colors font-display cursor-pointer';

const Header = memo(({ view, setView, isDark, toggleTheme, sync, setSync, copied, copyHtml, converted, convertText, downloadMd, downloadHtml }) => {
  return (
    <header className="flex items-center gap-3 px-4 py-2.5 bg-warm-panel dark:bg-dark-panel border-b border-warm-line dark:border-dark-border shrink-0 z-10">

      {/* Logo / brand */}
      <div className="flex items-center gap-2.5 select-none">
        <div className="w-8 h-8 rounded-lg bg-warm-ink dark:bg-dark-heading text-warm-panel dark:text-dark-bg grid place-items-center font-mono font-bold text-sm">
          MD
        </div>
        <div>
          <h1 className="text-[15px] font-bold leading-none tracking-tight text-warm-ink dark:text-dark-heading font-display">
            Mark Doan
          </h1>
          <small className="block text-[10px] text-warm-dim dark:text-dark-dim mt-0.5 leading-none font-display">
            Converter &middot; live &middot; github-flavored
          </small>
        </div>
      </div>

      <div className="flex-1" />

      {/* View switcher */}
      <div className="flex gap-1 bg-warm-bg dark:bg-dark-bg border border-warm-line dark:border-dark-border rounded-lg p-1">
        {['split', 'preview', 'html'].map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`text-xs font-semibold rounded-md px-3 py-1.5 capitalize transition-colors font-display cursor-pointer ${
              view === v
                ? 'bg-accent text-white'
                : 'text-warm-dim dark:text-dark-dim hover:text-warm-ink dark:hover:text-dark-text'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {/* Sync scroll */}
      <label className="flex items-center gap-1.5 text-xs text-warm-dim dark:text-dark-dim cursor-pointer select-none font-display">
        <input
          type="checkbox"
          checked={sync}
          onChange={(e) => setSync(e.target.checked)}
          className="accent-accent"
        />
        Sync scroll
      </label>

      {/* Theme toggle */}
      <button onClick={toggleTheme} className={BTN}>
        {isDark ? '☀ Light' : '🌙 Dark'}
      </button>

      {/* Actions */}
      <button onClick={convertText} className={BTN} title="Convert plain text in editor to Markdown">
        {converted ? 'Converted ✓' : 'Text → MD'}
      </button>

      <button onClick={copyHtml} className={BTN}>
        {copied ? 'Copied ✓' : 'Copy HTML'}
      </button>

      <button onClick={downloadMd} className={BTN}>.md</button>

      <button onClick={downloadHtml} className={BTN}>.html</button>

    </header>
  );
});

Header.displayName = 'Header';

export default Header;
