import { forwardRef } from 'react';

const Editor = forwardRef(({ value, onChange, onScroll, onPaste, ratio }, ref) => {
  return (
    <div
      className="h-full overflow-auto bg-warm-panel dark:bg-dark-panel border-r border-warm-line dark:border-dark-border"
      style={{ flex: `0 0 ${ratio * 100}%` }}
    >
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={onScroll}
        onPaste={onPaste}
        spellCheck={false}
        className="w-full h-full border-0 outline-none resize-none bg-transparent text-warm-ink dark:text-dark-text font-mono text-[13.5px] leading-[1.7] py-[22px] px-6 tab-size-2"
      />
    </div>
  );
});

Editor.displayName = 'Editor';

export default Editor;
