import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
  };

  return (
    <section className="relative w-full min-h-[75vh] md:min-h-[85vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
      
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] radial-glow rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] radial-glow-amber rounded-full pointer-events-none -z-10" />
      
      {/* Dynamic Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.015] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(var(--text-primary) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <motion.div 
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-text-primary leading-[0.9] mb-6"
        >
          PRIYA <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#818cf8] to-accent-secondary">MANNA</span>
        </motion.h1>
        
        <motion.h2 
          variants={itemVariants}
          className="text-xs md:text-sm tracking-[0.4em] uppercase text-text-secondary font-bold mb-8"
        >
          Web Designer · UI/UX Designer · Frontend Developer
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl lg:text-2xl font-light text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Crafting <span className="text-text-primary font-medium">highly refined interfaces</span> and immersive digital products that bridge the gap between design and clean code.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center items-center"
        >
          <button 
            onClick={() => scrollToSection('work')}
            className="group relative bg-text-primary text-bg-primary px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-accent hover:text-white transition-all duration-300 shadow-lg flex items-center gap-2 overflow-hidden cursor-pointer"
          >
            View Selected Work
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="glass-card text-text-primary border border-border px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-text-primary/[0.03] transition-all duration-300 shadow-md cursor-pointer"
          >
            Get In Touch
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 opacity-35 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border border-text-primary/30 rounded-full flex justify-center p-1"
          >
            <div className="w-1 h-2 bg-text-primary rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Glass Floating Badges (Visible on larger screens) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block -z-10">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: [0, -12, 0], opacity: 0.8 }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="absolute top-[25%] left-[5%] glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-border shadow-xl"
        >
          <span className="text-xl">✨</span>
          <div className="text-left">
            <p className="text-[10px] text-text-muted uppercase tracking-widest">Focus</p>
            <p className="text-xs font-semibold text-text-primary">Visual Design</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: [0, 10, 0], opacity: 0.8 }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[30%] left-[8%] glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-border shadow-xl"
        >
          <span className="text-xl">💻</span>
          <div className="text-left">
            <p className="text-[10px] text-text-muted uppercase tracking-widest">Stack</p>
            <p className="text-xs font-semibold text-text-primary">React & Tailwind</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: [0, -8, 0], opacity: 0.8 }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="absolute top-[30%] right-[6%] glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-border shadow-xl"
        >
          <span className="text-xl">🎨</span>
          <div className="text-left">
            <p className="text-[10px] text-text-muted uppercase tracking-widest">Tools</p>
            <p className="text-xs font-semibold text-text-primary">Figma Master</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: [0, 12, 0], opacity: 0.8 }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[25%] right-[10%] glass-card px-5 py-3 rounded-2xl flex items-center gap-3 border border-border shadow-xl"
        >
          <span className="text-xl">📐</span>
          <div className="text-left">
            <p className="text-[10px] text-text-muted uppercase tracking-widest">Philosophy</p>
            <p className="text-xs font-semibold text-text-primary">Pixel Perfect</p>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
