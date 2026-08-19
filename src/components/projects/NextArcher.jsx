import { useState, useEffect, useRef } from 'react';
import ScrollReveal from '../ScrollReveal';
import ProjectTag from '../ProjectTag';

const NextArcher = () => {
  const videoRef = useRef(null);
  const [activeDesktopTab, setActiveDesktopTab] = useState('afternoon');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const emotionStates = [
    { icon: '☀️', bg: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20', label: 'Happy + Day', desc: 'Rainbow and bright sun' },
    { icon: '🌙', bg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', label: 'Positive + Night', desc: 'Stars & aurora light' },
    { icon: '🌧️', bg: 'bg-slate-500/10 text-slate-400 border-slate-500/20', label: 'Sad', desc: 'Rainy overcast grid' },
    { icon: '📱', bg: 'bg-purple-500/10 text-purple-400 border-purple-500/20', label: 'Responsive', desc: 'Adapts to screens' },
  ];

  const desktopScreens = [
    { id: 'afternoon', name: 'Afternoon', src: '/assets/next-archer/desktop-afternoon.png', desc: 'Sunny afternoon theme with warm cloud gradients' },
    { id: 'night', name: 'Night', src: '/assets/next-archer/desktop-night.png', desc: 'Starry midnight theme with deep blue ambient light' },
    { id: 'aurora', name: 'Aurora', src: '/assets/next-archer/desktop-aurora.png', desc: 'Aurora borealis theme with glowing green night sky' }
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" id="project-01">
      
      {/* Background radial glow */}
      <div className="absolute top-[30%] right-[-10%] w-[400px] h-[400px] radial-glow rounded-full pointer-events-none -z-10 opacity-50" />

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <ScrollReveal>
          <div className="relative mb-12">
            <span className="absolute -top-12 -left-2 md:-top-20 md:-left-6 text-[8rem] md:text-[12rem] font-bold text-text-primary/[0.03] pointer-events-none select-none leading-none">
              01
            </span>
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-3">
                Emotion-Aware AI Workspace
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-text-primary mb-6">
                Next Archer
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                <ProjectTag>Frontend</ProjectTag>
                <ProjectTag>UI/UX</ProjectTag>
                <ProjectTag>Responsive Design</ProjectTag>
                <ProjectTag>Dynamic UI</ProjectTag>
              </div>
              <p className="text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed">
                An AI workspace where the visual environment adapts dynamically to the user's emotional state and time of day.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Cinematic Video */}
        <ScrollReveal delay={0.15}>
          <div className="flex flex-col items-center my-12 md:my-16">
            <p className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-bold mb-4">
              Demo Walkthrough (Video)
            </p>
            <div 
              onClick={togglePlay}
              className="w-full max-w-[320px] aspect-[9/16] rounded-2xl overflow-hidden bg-gray-950 shadow-2xl border border-white/5 cursor-pointer relative group"
              title="Click to play/pause"
            >
              <video
                ref={videoRef}
                poster="/assets/next-archer/mobile-happy-day.png"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-contain bg-black"
              >
                <source src="/assets/next-archer/demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Subtle overlay helper on hover */}
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="bg-white/90 backdrop-blur-sm text-bg-primary px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-md">
                  Click to play/pause
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Emotion → Environment Grid */}
        <ScrollReveal delay={0.1}>
          <div className="mb-16 md:mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-text-muted font-semibold mb-6">
              Emotion → Environment States
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {emotionStates.map((state) => (
                <div key={state.label} className="glass-card border border-border rounded-xl p-5 transition-all duration-300">
                  <div className={`w-9 h-9 rounded-full ${state.bg} border flex items-center justify-center mb-3`}>
                    <span className="text-base">{state.icon}</span>
                  </div>
                  <h4 className="font-semibold text-sm text-text-primary">{state.label}</h4>
                  <p className="text-xs text-text-secondary mt-1">{state.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Restructured Screenshots Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start my-16 md:my-24">
          
          {/* Left Column (Desktop Showcase) — col-span-7 */}
          <ScrollReveal className="lg:col-span-7 space-y-6" delay={0.1}>
            <h3 className="text-xs uppercase tracking-[0.3em] text-text-muted font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Desktop Experience
            </h3>
            
            {/* Interactive Browser Mockup */}
            <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-950/80">
              {/* Browser Header Bar */}
              <div className="bg-slate-950/70 px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] opacity-80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#eab308] opacity-80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e] opacity-80" />
                </div>
                
                {/* Custom Glass Tabs */}
                <div className="flex gap-1 bg-white/5 p-0.5 rounded-lg border border-white/5">
                  {desktopScreens.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDesktopTab(tab.id)}
                      className={`px-3 py-1 rounded-md text-[9px] font-bold tracking-widest uppercase transition-all duration-300 ${
                        activeDesktopTab === tab.id
                          ? 'bg-white/10 text-white shadow-sm'
                          : 'text-text-secondary hover:text-white'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
                <div className="w-12" /> {/* spacer to balance layout */}
              </div>
              
              {/* Browser Screen Content */}
              <div className="relative aspect-[16/10] bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={desktopScreens.find(s => s.id === activeDesktopTab).src}
                  alt={desktopScreens.find(s => s.id === activeDesktopTab).desc}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
            </div>
            <p className="text-xs text-text-muted italic px-2">
              {desktopScreens.find(s => s.id === activeDesktopTab).desc} (click tabs above to test states)
            </p>
          </ScrollReveal>

          {/* Right Column (Mobile Showcase) — col-span-5 */}
          <ScrollReveal className="lg:col-span-5 space-y-6" delay={0.15}>
            <h3 className="text-xs uppercase tracking-[0.3em] text-text-muted font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-accent-secondary rounded-full" /> Mobile Adaptation
            </h3>
            
            {/* Double Phone Overlap Showcase */}
            <div className="glass-card rounded-3xl p-6 md:p-8 flex justify-center gap-6 bg-gradient-to-tr from-accent/5 to-accent-secondary/5 border border-border relative overflow-hidden h-[440px] md:h-[480px]">
              
              {/* Background gradient orb inside card for color depth */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

              {/* Phone 1: Day state */}
              <div className="w-1/2 max-w-[170px] rounded-[24px] overflow-hidden border-4 border-slate-900 shadow-2xl bg-slate-950 transform -translate-y-4 hover:translate-y-0 transition-all duration-500 relative group/phone">
                <img
                  src="/assets/next-archer/mobile-happy-day.png"
                  alt="Next Archer mobile day state"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm text-[8px] uppercase tracking-wider text-white px-2.5 py-1 rounded-full border border-white/10 opacity-0 group-hover/phone:opacity-100 transition-opacity">
                  Day State
                </div>
              </div>
              
              {/* Phone 2: Night state */}
              <div className="w-1/2 max-w-[170px] rounded-[24px] overflow-hidden border-4 border-slate-900 shadow-2xl bg-slate-950 transform translate-y-4 hover:translate-y-0 transition-all duration-500 relative group/phone2">
                <img
                  src="/assets/next-archer/mobile-night.png"
                  alt="Next Archer mobile night state"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-sm text-[8px] uppercase tracking-wider text-white px-2.5 py-1 rounded-full border border-white/10 opacity-0 group-hover/phone2:opacity-100 transition-opacity">
                  Night State
                </div>
              </div>
            </div>
            <p className="text-xs text-text-muted text-center">
              Mobile interfaces dynamically adjust colors and typography to ambient settings
            </p>
          </ScrollReveal>
          
        </div>

        {/* Role + CTA */}
        <ScrollReveal delay={0.15}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-border pt-8 mt-12">
            <p className="text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">Role:</span> Frontend · UI/UX · Interaction Design
            </p>
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm cursor-default group">
              View Project Details
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default NextArcher;
