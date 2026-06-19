const HtmlSource = ({ html }) => {
  return (
    <pre className="flex-1 overflow-auto bg-[#0d1117] text-[#c9d1d9] font-mono text-[12.5px] leading-[1.6] p-5 whitespace-pre-wrap break-words m-0">
      {html}
    </pre>
  );
};

export default HtmlSource;
