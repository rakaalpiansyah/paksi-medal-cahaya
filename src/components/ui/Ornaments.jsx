import { motion } from 'framer-motion';

export const FloatingOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <motion.div 
      animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-gold-500/10 rounded-full blur-[100px]"
    />
    <motion.div 
      animate={{ y: [0, 40, 0], x: [0, -30, 0], scale: [1, 1.2, 1] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]"
    />
    <motion.div 
      animate={{ y: [0, -20, 0], scale: [1, 0.9, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px]"
    />
  </div>
);

export const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 dark:opacity-20">
    {/* Diamond Shape */}
    <motion.svg 
      animate={{ rotate: 360, y: [0, 30, 0] }}
      transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
      className="absolute top-[15%] right-[15%] w-16 h-16 text-gold-500" 
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"
    >
      <path d="M12 2L22 12L12 22L2 12L12 2Z" />
    </motion.svg>

    {/* Sparkle Shape */}
    <motion.svg 
      animate={{ rotate: -360, scale: [1, 1.2, 1] }}
      transition={{ rotate: { duration: 25, repeat: Infinity, ease: "linear" }, scale: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
      className="absolute bottom-[25%] left-[10%] w-12 h-12 text-gold-400" 
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"
    >
      <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
    </motion.svg>

    {/* Dot Grid Pattern */}
    <motion.div 
      animate={{ opacity: [0.1, 0.3, 0.1] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[40%] right-[5%] w-32 h-32"
      style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '16px 16px', color: 'rgba(212, 175, 55, 0.5)' }}
    />
  </div>
);

export const SectionDivider = () => (
  <div className="flex items-center justify-center gap-4 mt-6 mb-8 opacity-70">
    <div className="w-16 md:w-32 h-[1px] bg-gradient-to-r from-transparent to-gold-500"></div>
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="relative flex items-center justify-center w-6 h-6"
    >
      <svg className="w-6 h-6 text-gold-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
      </svg>
      <div className="absolute w-2 h-2 bg-gold-400 rounded-full animate-ping"></div>
    </motion.div>
    <div className="w-16 md:w-32 h-[1px] bg-gradient-to-l from-transparent to-gold-500"></div>
  </div>
);
