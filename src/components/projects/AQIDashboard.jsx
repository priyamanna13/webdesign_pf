import ScrollReveal from '../ScrollReveal';
import ProjectTag from '../ProjectTag';

const AQIDashboard = () => {
  const annotations = [
    { title: 'Interactive Map', desc: 'Explore spatial pollution patterns' },
    { title: 'Live Station Switching', desc: 'Move between monitoring locations' },
    { title: 'Predictive Insights', desc: 'Surface potential pollution impacts' },
    { title: 'State Feedback', desc: 'Clearly communicate live-data interruptions' },
    { title: 'Multilingual UI', desc: 'Support accessible information delivery' },
  ];

  return (
    <section className="py-24 md:py-32 border-t border-white/10 relative overflow-hidden" id="project-03">
      
      {/* Background glow */}
      <div className="absolute top-[40%] left-[-15%] w-[400px] h-[400px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Large decorative number */}
        <span className="absolute top-8 left-6 md:left-12 text-[8rem] md:text-[12rem] font-bold text-text-primary/[0.02] pointer-events-none select-none leading-none">
          03
        </span>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left text column */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">
                Environmental Intelligence Dashboard
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                AQI Attribution Engine
              </h2>
            </div>

            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              An interactive environmental intelligence platform designed to monitor air quality, investigate pollution sources, and communicate actionable insights.
            </p>

            <div className="flex flex-wrap gap-2">
              <ProjectTag>Frontend</ProjectTag>
              <ProjectTag>Data Visualization</ProjectTag>
              <ProjectTag>GIS</ProjectTag>
              <ProjectTag>AI</ProjectTag>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              <a
                href="https://aqi-dashboard-pxpo.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all group cursor-pointer"
              >
                Launch Live Demo <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="https://github.com/priyamanna13/AeroTrace"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-accent font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all group cursor-pointer"
              >
                View GitHub <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          {/* Right visual column */}
          <ScrollReveal className="lg:col-span-8 space-y-8" delay={0.1}>
            
            {/* macOS Browser Mockup */}
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-950/80">
              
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
                  🔒 aqi-dashboard-pxpo.onrender.com
                </div>
              </div>

              {/* Image content */}
              <div className="relative bg-slate-950 overflow-hidden group">
                <img
                  src="/assets/aqi/dashboard.jpeg"
                  alt="AQI Forensic Attribution Engine — Interactive dashboard showing Pune air quality monitoring with station selection, pollution attribution, wind data, and predictive forecasts"
                  loading="lazy"
                  className="w-full h-auto block group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Annotation grid */}
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-bold">
                DATA → INVESTIGATION → ACTION
              </p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {annotations.map((item) => (
                  <div key={item.title} className="glass-card border border-white/5 rounded-xl p-4 hover:border-white/10 transition-colors">
                    <h5 className="text-[10px] uppercase tracking-wider font-bold text-white mb-1.5 leading-tight">
                      {item.title}
                    </h5>
                    <p className="text-[11px] text-text-secondary leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AQIDashboard;
