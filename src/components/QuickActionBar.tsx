import { motion } from 'framer-motion';
import { Phone, MessageCircle, FileText } from 'lucide-react';

export default function QuickActionBar() {
  const handleQuote = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-8 bg-white relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Call Now */}
          <motion.a
            href="tel:+18761234567"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl btn-primary shadow-xl text-base font-bold min-w-[200px] justify-center"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs opacity-80 leading-none mb-0.5">Tap to call</div>
              <div>Call Now</div>
            </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/18761234567"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl whatsapp-btn text-white shadow-xl text-base font-bold min-w-[200px] justify-center transition-all duration-300 hover:opacity-90"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs opacity-80 leading-none mb-0.5">Message us</div>
              <div>WhatsApp</div>
            </div>
          </motion.a>

          {/* Get Quote */}
          <motion.button
            onClick={handleQuote}
            className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-navy text-white shadow-xl text-base font-bold min-w-[200px] justify-center transition-all duration-300 hover:bg-navy-light"
            style={{ backgroundColor: '#0B3C5D' }}
            whileHover={{ scale: 1.05, y: -3, backgroundColor: '#1a5276' }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <FileText className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs opacity-70 leading-none mb-0.5">100% Free</div>
              <div>Get Quote</div>
            </div>
          </motion.button>
        </motion.div>

        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mt-5"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-gray-500 font-medium">
            Typically respond within <strong className="text-gray-700">30 minutes</strong> · Available <strong className="text-gray-700">24/7</strong>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
