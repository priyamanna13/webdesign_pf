import ScrollReveal from './ScrollReveal';

export default function About() {
  const skills = [
    {
      category: 'DESIGN',
      items: ['Figma', 'UI/UX Design', 'Wireframing', 'Interactive Prototyping', 'Information Architecture'],
      icon: '🎨'
    },
    {
      category: 'FRONTEND',
      items: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Framer Motion'],
      icon: '💻'
    },
    {
      category: 'TOOLS',
      items: ['Git & GitHub', 'VS Code', 'Adobe Photoshop', 'Canva Pro', 'Responsive Testing Tools'],
      icon: '⚙️'
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden border-t border-white/10">
      
      {/* Background Glow */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-xs uppercase tracking-[0.3em] text-text-muted font-bold mb-12 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" /> About Me
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Bio Column */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-lg md:text-xl font-light text-text-secondary leading-relaxed">
                I'm a third-year <span className="text-white font-semibold">Computer Engineering student</span> focused on the space where design and technology meet.
              </p>
              <p className="text-base text-text-secondary leading-relaxed">
                I enjoy taking complex ideas and turning them into interfaces that feel intuitive, purposeful, and visually engaging — from consumer e-commerce platforms to AI developer dashboards.
              </p>
            </div>
            
            {/* Skills Cards Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div key={skill.category} className="glass-card border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all duration-300 shadow-lg">
                  <div className="text-xl mb-4">{skill.icon}</div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-white font-bold mb-4">{skill.category}</h3>
                  <ul className="flex flex-col gap-2.5">
                    {skill.items.map((item) => (
                      <li key={item} className="text-xs text-text-secondary flex items-start gap-2">
                        <span className="text-accent text-[8px] mt-1">▪</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
