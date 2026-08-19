import ScrollReveal from './ScrollReveal';

export default function Achievements() {
  const achievements = [
    { title: '1st Place', desc: 'ISSD Research Sprint 2026, TCET', icon: '🏆' },
    { title: '3rd Place', desc: 'COMPOSIT 2026 Ideathon, IIT Kharagpur', icon: '💡' },
    { title: '9.32 CGPA', desc: 'Current Academic Standing', icon: '🎓' }
  ];

  return (
    <section className="py-20 md:py-24 max-w-6xl mx-auto px-6 relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <ScrollReveal>
        <div className="glass-panel rounded-3xl border border-white/5 p-8 md:p-12 bg-slate-900/40 backdrop-blur-xl shadow-2xl relative z-10 flex flex-col md:flex-row md:items-center justify-around gap-8 md:gap-4">
          
          {achievements.map((item, index) => (
            <div 
              key={item.title} 
              className={`flex flex-col items-center md:items-start text-center md:text-left flex-1 px-4 ${
                index > 0 ? 'md:border-l md:border-white/10 md:pl-12' : ''
              }`}
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h3 className="text-2xl md:text-3xl font-black text-white">{item.title}</h3>
              <p className="text-xs uppercase tracking-widest text-text-secondary mt-1.5 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </ScrollReveal>
    </section>
  );
}
