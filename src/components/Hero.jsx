import { motion, useTransform } from 'framer-motion';

const Hero = ({ scrollYProgress }) => {
  // Hero reveal transforms
  const y = useTransform(scrollYProgress, [0.3, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.8], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.4, 1], [0.8, 1]);

  return (
    <section className="relative min-h-[200vh] w-full bg-[#050B1A] flex flex-col items-center">
      {/* Sticky Container for Hero Content */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Visuals */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[100px] rounded-full" />
          
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        </div>

        <motion.div 
          style={{ y, opacity, scale }}
          className="relative z-10 container mx-auto px-6 text-center"
        >
          <motion.span 
            className="inline-block text-blue-400 text-sm font-medium tracking-[0.4em] uppercase mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Creative Developer & Designer
          </motion.span>
          
          <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
            MAKING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
              IMPACTFUL
            </span> <br />
            DIGITAL.
          </h2>

          <p className="max-w-2xl mx-auto text-white/50 text-lg md:text-xl font-light leading-relaxed mb-12">
            Building high-end digital products with a focus on cinematic motion, 
            premium aesthetics, and immersive user experiences.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-blue-500 hover:text-white transition-all duration-500">
              View Projects
            </button>
            <button className="px-10 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-all duration-500">
              About Me
            </button>
          </div>
        </motion.div>
      </div>

      {/* Spacer for more scroll depth if needed */}
      <div className="h-[100vh]" />
    </section>
  );
};

export default Hero;
