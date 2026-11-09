import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 3500);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative w-96 h-96 flex items-center justify-center">
            {/* Background minimal circle */}
            <svg
              className="absolute w-full h-full -rotate-90"
              viewBox="0 0 200 200"
            >
              <circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke="rgba(201, 168, 76, 0.1)"
                strokeWidth="1"
              />
              <motion.circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke="rgba(201, 168, 76, 1)"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.5, ease: [0.76, 0, 0.24, 1] }}
              />
            </svg>

            {/* Logo Reveal */}
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0.5 }}
              animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
              transition={{
                delay: 0.8,
                duration: 1.5,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="w-64 h-auto flex items-center justify-center"
            >
              <img
                src="https://assets.cdn.filesafe.space/Nr3DCV6eQ1aDpAfy2BXv/media/6a3bf09d0cd3954cb2121080.png"
                alt="Luxe Catering Logo"
                className="w-full h-auto object-contain mix-blend-screen"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
