import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const contactLinks = [
    {
      name: 'Email',
      href: 'mailto:priyamanna1307@gmail.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
      )
    },
    {
      name: 'Phone',
      href: 'tel:9130324670',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      )
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
      )
    },
    {
      name: 'GitHub',
      href: 'https://github.com/priyamanna13',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      )
    },
    {
      name: 'Figma',
      href: 'https://figma.com',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/></svg>
      )
    }
  ];

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden border-t border-border">
      
      {/* Background glow orbs */}
      <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />
      <div className="absolute bottom-0 left-[10%] w-[350px] h-[350px] radial-glow-amber rounded-full pointer-events-none -z-10 opacity-20" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-[9px] tracking-[0.3em] uppercase text-text-secondary font-bold mb-8">
            Let's Connect
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-text-primary leading-tight mb-6">
            LET'S BUILD SOMETHING <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#818cf8]">MEANINGFUL.</span>
          </h2>
          
          <p className="text-text-secondary text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            Have a project, internship opportunity, or design challenge? I'd love to collaborate.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {contactLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="glass-card hover:bg-text-primary/[0.03] border border-border text-text-primary rounded-2xl px-6 py-3.5 flex items-center gap-2.5 transition-all duration-300 shadow-md group text-xs uppercase tracking-widest font-bold cursor-pointer"
              >
                <span className="text-text-secondary group-hover:text-accent transition-colors">
                  {link.icon}
                </span>
                {link.name}
              </a>
            ))}
          </div>

        </ScrollReveal>
      </div>
    </section>
  );
}
