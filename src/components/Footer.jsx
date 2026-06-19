const Footer = ({ stats }) => {
  const Stat = ({ label, value }) => (
    <span className="font-display">
      <b className="text-warm-ink dark:text-dark-text font-semibold">{value}</b>{' '}
      {label}
    </span>
  );

  return (
    <footer className="flex items-center gap-4 px-4 py-1.5 bg-warm-panel dark:bg-dark-panel border-t border-warm-line dark:border-dark-border shrink-0 text-[11px] text-warm-dim dark:text-dark-dim">
      <Stat value={stats.words} label="words" />
      <Stat value={stats.chars} label="chars" />
      <Stat value={stats.lines} label="lines" />
      <span className="font-display">
        ~<b className="text-warm-ink dark:text-dark-text font-semibold">{stats.read}</b> min read
      </span>
      <div className="flex-1" />
      <span className="text-warm-faint dark:text-dark-dim font-display">
        marked &middot; DOMPurify &middot; highlight.js
      </span>
    </footer>
  );
};

export default Footer;
