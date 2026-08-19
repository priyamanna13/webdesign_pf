export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 relative overflow-hidden bg-slate-950/20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white">Priya Manna</h4>
        <p className="text-[10px] uppercase tracking-widest text-text-muted mt-2">Web Designer · UI/UX Designer · Frontend Developer</p>
        <p className="text-[10px] text-text-muted mt-6">© 2026 Priya Manna. All rights reserved.</p>
        <div className="mt-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-wider font-semibold text-text-muted">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
          <span>·</span>
          <a href="https://github.com/priyamanna13" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
          <span>·</span>
          <a href="https://figma.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Figma</a>
        </div>
      </div>
    </footer>
  );
}
