import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { waHref } from '../lib/site';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={waHref("Hi Kamoy Electrical — I’d like a free quote.")}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden sm:flex fixed bottom-6 right-24 z-40 w-14 h-14 rounded-2xl whatsapp-btn shadow-2xl items-center justify-center text-white"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', bounce: 0.5 }}
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  );
}