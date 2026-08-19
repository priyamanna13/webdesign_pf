import ScrollReveal from '../ScrollReveal';
import ProjectTag from '../ProjectTag';

const GitAtlas = () => {
  const supportingScreens = [
    { src: '/assets/gitatlas/security-findings.png', alt: 'GitAtlas Security Findings — severity-tagged vulnerability cards with fix recommendations' },
    { src: '/assets/gitatlas/live-agent-pipeline.png', alt: 'GitAtlas Live Agent Pipeline — real-time AI agents analyzing a repository' },
    { src: '/assets/gitatlas/initial-screen.png', alt: 'GitAtlas Landing — search interface to analyze any GitHub repository' },
  ];

  return (
    <section className="py-24 md:py-32 border-t border-white/10 relative overflow-hidden" id="project-04">
      
      {/* Background glow */}
      <div className="absolute top-[20%] right-[-15%] w-[400px] h-[400px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Large decorative number */}
        <span className="absolute top-8 right-6 md:right-12 text-[8rem] md:text-[12rem] font-bold text-text-primary/[0.02] pointer-events-none select-none leading-none">
          04
        </span>

        {/* Header — centered for this project to create layout variety */}
        <ScrollReveal>
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">
              AI Developer Intelligence Platform
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              GitAtlas
            </h2>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
              An AI-powered intelligence layer for GitHub repositories that turns complex codebase analysis into an understandable product experience.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <ProjectTag>Product UI</ProjectTag>
              <ProjectTag>Frontend</ProjectTag>
              <ProjectTag>AI</ProjectTag>
              <ProjectTag>Developer Tools</ProjectTag>
            </div>
          </div>
        </ScrollReveal>

        {/* Main dashboard screenshot — macOS browser mockup */}
        <ScrollReveal delay={0.1}>
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-950/80 mb-8">
            
            {/* Window Header */}
            <div className="bg-slate-950/70 px-4 py-3 flex items-center border-b border-white/5 relative">
              {/* Window Dots */}
              <div className="flex gap-1.5 absolute left-4">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] opacity-80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#eab308] opacity-80" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e] opacity-80" />
              </div>
              {/* Dummy Address Bar */}
              <div className="mx-auto bg-white/5 border border-white/5 rounded px-8 py-0.5 text-[9px] text-text-muted tracking-wide w-1/2 text-center select-none truncate">
                🔒 gitatlas.dev/dashboard
              </div>
            </div>

            {/* Image content */}
            <div className="relative bg-slate-950 overflow-hidden group">
              <img
                src="/assets/gitatlas/dashboard.png"
                alt="GitAtlas Main Dashboard — repository analysis showing architecture detection, complexity scoring, tech stack, and AI-verified architecture verdict"
                loading="lazy"
                className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Supporting screenshots — 3 column grid */}
        <ScrollReveal delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
            {supportingScreens.map((img) => (
              <div key={img.alt} className="rounded-xl overflow-hidden border border-white/10 shadow-lg bg-slate-950/50 group">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Quote + CTA */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-white/10 pt-8 mt-12">
            <blockquote className="text-base md:text-lg font-light text-text-secondary italic">
              "Designed interfaces that transform complex repository analysis into structured, digestible insights."
            </blockquote>
            <a
              href="https://github.com/priyamanna13/GitAtlas-Hackathon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all shrink-0 group"
            >
              View GitHub Repo <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GitAtlas;
