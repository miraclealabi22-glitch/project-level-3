import { motion, useTransform } from 'framer-motion';

const Loader = ({ scrollYProgress, showIndicator }) => {
  // Cinematic transforms for the text "portal" effect
  const scale = useTransform(scrollYProgress, [0, 1], [1, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 0.5, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.5], [0, 20]);
  const logoScale = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const logoOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <motion.div 
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050B1A] overflow-hidden pointer-events-none"
      style={{
        opacity: useTransform(scrollYProgress, [0.8, 1], [1, 0])
      }}
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 blur-[120px] rounded-full" />
      </div>

      {/* Logo Section */}
      <motion.div
        style={{ scale: logoScale, opacity: logoOpacity }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="60" height="60" rx="12" fill="white" fillOpacity="0.1" />
          <path d="M15 45V15H25L30 25L35 15H45V45" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 15L45 45" stroke="white" strokeWidth="2" strokeOpacity="0.2" />
        </svg>
      </motion.div>

      {/* Main Text Portal */}
      <motion.div
        style={{ 
          scale, 
          opacity, 
          filter: `blur(${blur}px)` 
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <h1 className="text-4xl md:text-7xl font-bold text-white tracking-[0.3em] uppercase text-center whitespace-nowrap">
          Welcome to My Portfolio
        </h1>
        
        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 bg-white blur-[40px] opacity-10" />
      </motion.div>

      {/* Futuristic Accents */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-20 left-10 text-[10px] text-white/40 tracking-[0.5em] uppercase vertical-text hidden md:block"
      >
        Digital Experience v2.0
      </motion.div>
    </motion.div>
  );
};

export default Loader;
