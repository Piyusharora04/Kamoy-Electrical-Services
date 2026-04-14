import { motion } from 'framer-motion';
import { Phone, Zap, Clock, ArrowRight } from 'lucide-react';
import { SITE, telHref, waHref } from '../lib/site';

export default function UrgencyCTA() {
  return (
    <section className="py-24 md:py-32 bg-navy-gradient relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-yellow-400 to-transparent"
              style={{ left: `${i * 14 + 1}%`, top: 0, bottom: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 via-transparent to-navy-900/80" style={{ background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.08) 0%, transparent 70%)' }} />
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        {/* Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
          className="inline-flex w-24 h-24 rounded-3xl bg-gradient-to-br from-yellow-400 to-yellow-500 items-center justify-center mb-8 shadow-2xl glow-yellow mx-auto"
        >
          <Zap className="w-12 h-12" style={{ color: '#0B3C5D' }} fill="#0B3C5D" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight tracking-tight"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Need an Electrician{" "}
          <span className="gradient-text">Right Now?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-blue-200 text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Don't risk it. Electrical emergencies are dangerous. Call us right now and we'll be there fast — day or night, 365 days a year.
        </motion.p>

        {/* Status indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-10"
        >
          {[
            { icon: <Clock className="w-4 h-4" />, text: '< 1 Hour Response' },
            { icon: <span className="text-sm">📍</span>, text: 'Serving Portmore & Surrounding Areas' },
            { icon: <span className="text-sm">🔒</span>, text: 'Licensed & Insured' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-blue-200 text-sm">
              <span className="text-yellow-400">{item.icon}</span>
              {item.text}
            </div>
          ))}
        </motion.div>

        {/* Big CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href={telHref()}
            className="group relative inline-flex items-center gap-4 px-10 py-5 rounded-2xl btn-primary text-xl font-black shadow-2xl glow-yellow overflow-hidden"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="w-6 h-6" />
            <span>Call Now — {SITE.phone.display}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href={waHref("Hi Kamoy Electrical — I need an electrician urgently.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl border-2 border-white/20 text-white text-lg font-bold hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.856L0 24l6.335-1.52A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.032-1.385l-.361-.214-3.735.896.938-3.632-.235-.374A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
            </svg>
            WhatsApp Us
          </motion.a>
        </motion.div>

        {/* Small reassurance text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-blue-300 text-sm mt-6"
        >
          ✓ No call-out fees · ✓ Upfront pricing · ✓ Same-day service available
        </motion.p>
      </div>
    </section>
  );
}
