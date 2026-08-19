export default function ProjectTag({ children, label, text }) {
  const content = children || label || text;
  return (
    <span className="inline-block px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase text-text-secondary glass-card border border-white/5 rounded-full shadow-sm hover:border-white/10 transition-colors">
      {content}
    </span>
  );
}
