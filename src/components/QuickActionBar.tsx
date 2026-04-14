import { motion } from 'framer-motion';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { SITE, telHref, waHref } from '../lib/site';

export default function QuickActionBar() {
  const handleQuote = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative z-20 -mt-10 md:-mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto w-full rounded-3xl border border-white/60 bg-white/80 backdrop-blur-xl shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 sm:p-4">
            <div className="flex items-center gap-3 px-2 sm:px-3">
              <div className="hidden sm:flex w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 items-center justify-center shadow-lg">
                <span className="text-lg" style={{ color: '#0B3C5D' }}>⚡</span>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Need help fast?
                </div>
                <div className="text-xs text-gray-500">
                  Typical response within <strong className="text-gray-700">30 minutes</strong> · Available <strong className="text-gray-700">24/7</strong>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <motion.a
                href={telHref()}
                className="group flex items-center justify-center gap-2 px-5 py-3 rounded-2xl btn-primary shadow-lg text-sm font-extrabold"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="w-4 h-4" />
                Call Now
              </motion.a>

              <motion.a
                href={waHref("Hi Kamoy Electrical — I need assistance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 px-5 py-3 rounded-2xl whatsapp-btn text-white shadow-lg text-sm font-extrabold transition-all duration-300 hover:opacity-95"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </motion.a>

              <motion.button
                onClick={handleQuote}
                className="group flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-navy-gradient text-white shadow-lg text-sm font-extrabold transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <FileText className="w-4 h-4" />
                Get Quote
              </motion.button>
            </div>
          </div>

          <div className="px-5 pb-4 -mt-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Live line: <strong className="text-gray-700">{SITE.phone.display}</strong>
              </span>
              <span className="text-gray-300">•</span>
              <span>Free estimates</span>
              <span className="text-gray-300">•</span>
              <span>Portmore &amp; nearby areas</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
