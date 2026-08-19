import ScrollReveal from '../ScrollReveal';
import ProjectTag from '../ProjectTag';

const GauSetu = () => {
  const screenshots = [
    { src: '/assets/gausetu/page_7.png', alt: 'GauSetu Home Screen — product discovery and recommended deals' },
    { src: '/assets/gausetu/page_8.png', alt: 'GauSetu Categories Screen — browse dairy products' },
    { src: '/assets/gausetu/page_10.png', alt: 'GauSetu GauBot Screen — AI-powered product personalization' },
    { src: '/assets/gausetu/page_11.png', alt: 'GauSetu Product Detail Screen — milk subscription options' },
    { src: '/assets/gausetu/page_12.png', alt: 'GauSetu Checkout Screen — shipping and order placement' },
    { src: '/assets/gausetu/page_14.png', alt: 'GauSetu Order Tracking Screen — order confirmation' },
  ];

  return (
    <section className="py-24 md:py-32 border-t border-white/10 relative overflow-hidden" id="project-02">
      
      {/* Background Glow */}
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Large decorative number */}
        <span className="absolute top-8 right-6 md:right-12 text-[8rem] md:text-[12rem] font-bold text-text-primary/[0.02] pointer-events-none select-none leading-none">
          02
        </span>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Text and Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">E-Commerce Experience</span>
              <h2 className="text-3xl md:text-5xl font-black text-white">GauSetu</h2>
            </div>
            
            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              An end-to-end dairy e-commerce experience designed around product discovery, personalization, purchasing, delivery and feedback.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <ProjectTag>UI/UX</ProjectTag>
              <ProjectTag>Product Design</ProjectTag>
              <ProjectTag>Figma</ProjectTag>
              <ProjectTag>Prototyping</ProjectTag>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs uppercase tracking-[0.3em] text-text-muted font-bold">Key Journey Features</h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-text-secondary">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Onboarding flow
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Home discovery
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Browse by breed
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> GauBot personalization
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Subscription checkout
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Delivery tracking
                </li>
              </ul>
            </div>

            <div className="pt-4">
              <a 
                href="https://www.figma.com/proto/HdNm1SoKJkycHvy6yw66gR/Gausetu?page-id=46%3A541&node-id=53-325&p=f&viewport=-4343%2C466%2C1&t=5qHrvV879KR0PmRU-1&scaling=scale-down&content-scaling=fixed" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all text-xs uppercase tracking-widest group"
              >
                View Figma Prototype <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>

            <blockquote className="text-lg font-light text-text-secondary italic border-l-2 border-accent pl-4 py-1 mt-8">
              "Designed the complete customer journey from discovery to post-purchase experience."
            </blockquote>
          </div>
          
          {/* Right Mobile Collage with Cropped Uniform Heights */}
          <ScrollReveal className="lg:col-span-7" delay={0.15}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 glass-card bg-gradient-to-br from-accent/5 to-accent-secondary/5 p-6 md:p-8 rounded-3xl border border-border">
              {screenshots.map((screen, index) => (
                <div 
                  key={index} 
                  className="h-[320px] sm:h-[380px] md:h-[420px] w-full rounded-2xl overflow-hidden border border-border shadow-lg bg-bg-secondary hover:scale-[1.03] transition-all duration-300 group relative"
                >
                  <img 
                    src={screen.src} 
                    alt={screen.alt} 
                    loading="lazy" 
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Subtle gradient overlay at bottom to suggest scrolling */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-bg-secondary to-transparent pointer-events-none opacity-80" />
                </div>
              ))}
            </div>
            <p className="text-xs text-text-muted text-center mt-4">
              Selected screens from the GauSetu mobile application design (scroll preview)
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default GauSetu;
