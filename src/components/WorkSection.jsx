import ScrollReveal from './ScrollReveal';
import NextArcher from './projects/NextArcher';
import GauSetu from './projects/GauSetu';
import AQIDashboard from './projects/AQIDashboard';
import GitAtlas from './projects/GitAtlas';

export default function WorkSection() {
  return (
    <section id="work" className="py-24 md:py-32 relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] radial-glow rounded-full pointer-events-none -z-10 opacity-30" />

      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.3em] text-text-muted font-bold mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent rounded-full" /> Selected Work
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-text-secondary text-base md:text-lg max-w-xl leading-relaxed">
            A selection of interfaces and digital products I've designed, prototype-modeled, and built from scratch.
          </p>
        </ScrollReveal>
      </div>

      <div className="mt-12 md:mt-20">
        <NextArcher />
        <GauSetu />
        <AQIDashboard />
        <GitAtlas />
      </div>
    </section>
  );
}
