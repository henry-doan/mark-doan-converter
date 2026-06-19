const Divider = ({ onMouseDown }) => {
  return (
    <div
      onMouseDown={onMouseDown}
      className="w-2 flex-none flex items-center justify-center cursor-col-resize z-10 group select-none"
    >
      <div className="w-0.5 h-10 bg-warm-line2 dark:bg-dark-border rounded-full group-hover:bg-accent transition-colors duration-150" />
    </div>
  );
};

export default Divider;
