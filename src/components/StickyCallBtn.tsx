import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone } from 'lucide-react';

export default function StickyCallBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden"
          style={{ transform: 'translateX(-50%)' }}
        >
          <a
            href="tel:+18761234567"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl btn-primary font-bold text-base shadow-2xl glow-yellow"
            style={{ whiteSpace: 'nowrap' }}
          >
            <Phone className="w-5 h-5" />
            <span>Call Now — Free Estimate</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
