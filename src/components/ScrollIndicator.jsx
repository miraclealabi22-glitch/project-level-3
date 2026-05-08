import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';

const ScrollIndicator = ({ visible }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50 pointer-events-none"
    >
      <span className="text-white/50 text-xs font-light tracking-[0.2em] uppercase">Scroll</span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent relative overflow-hidden">
        <motion.div
          animate={{
            y: [0, 48, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-full h-1/3 bg-white"
        />
      </div>
    </motion.div>
  );
};

export default ScrollIndicator;
