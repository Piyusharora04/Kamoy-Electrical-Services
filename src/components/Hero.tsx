import { motion } from 'framer-motion';
import { useState } from 'react';
import { Phone, MessageCircle, Star, Users, Shield, Clock } from 'lucide-react';
import { SITE, telHref, waHref } from '../lib/site';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const handleQuote = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {!imgError && (
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.jpg`}
            alt="Professional electrician at work"
            className="w-full h-full object-cover object-center"
            loading="eager"
            onError={() => setImgError(true)}
          />
        )}
        {imgError && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,215,0,0.15),transparent_35%),linear-gradient(135deg,#072d47_0%,#0B3C5D_55%,#0a3354_100%)]" />
        )}
        <div className="absolute inset-0 hero-overlay" />
        {/* Extra gradient at bottom for smooth transition */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </div>

      {/* Animated grid overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,215,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating electric particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-30 md:pt-36 pb-20 md:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Trust strip (above headline) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 rounded-full glass border border-yellow-400/30 text-yellow-200 text-sm font-semibold mb-6"
            >
              <span className="inline-flex items-center gap-2">
                <Star className="w-4 h-4 star-filled" fill="#FFD700" />
                <span>4.8 Rating</span>
              </span>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-yellow-400" />
                <span>30+ Happy Customers</span>
              </span>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-400" />
                <span>24/7 Service</span>
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.02] mb-6 tracking-tight max-w-3xl"
            >
              Fast &amp; Reliable{" "}
              <span className="gradient-text">Electrician Services</span>
              <span className="block text-white mt-1">in {SITE.city}</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-blue-100 text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
            >
              Available 24/7 for emergency repairs, installations, and upgrades.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <motion.a
                href={telHref()}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl btn-primary text-base font-bold shadow-2xl glow-yellow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5" />
                Call Now — Available 24/7
              </motion.a>
              <motion.button
                onClick={handleQuote}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl border-2 border-white/30 text-white text-base font-semibold hover:bg-white/10 hover:border-yellow-400/50 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle className="w-5 h-5" />
                Get Free Quote
              </motion.button>
            </motion.div>

            {/* Micro reassurance */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4 text-blue-200 text-sm mb-4"
            >
              <span className="inline-flex items-center gap-2">
                <Shield className="w-4 h-4 text-yellow-400" />
                Licensed &amp; Insured
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-yellow-400">✓</span>
                Upfront pricing
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-yellow-400">✓</span>
                Same-day availability
              </span>
            </motion.div>

            <p className="text-xs text-blue-300 font-medium">
              No call-out fees for standard inspections • Free quote in minutes
            </p>
          </div>

          {/* Right — Glass Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="hidden lg:block float-animation"
          >
            <div className="glass-dark rounded-3xl p-8 shadow-2xl max-w-sm ml-auto ring-1 ring-white/20">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-navy-900" fill="none" viewBox="0 0 24 24" stroke="#0B3C5D" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>Kamoy Electrical</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">Online — Ready to Help</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: 'Jobs Completed', value: '500+', icon: <Shield className="w-4 h-4" /> },
                  { label: 'Experience', value: '10+ Years', icon: <Clock className="w-4 h-4" /> },
                  { label: 'Customer Rating', value: '4.8 / 5.0', icon: <Star className="w-4 h-4" fill="#FFD700" /> },
                  { label: 'Availability', value: '24 / 7', icon: <span className="text-sm">⚡</span> },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-3">
                    <div className="flex items-center gap-1.5 text-yellow-400 mb-1">
                      {stat.icon}
                      <span className="text-xs text-blue-200">{stat.label}</span>
                    </div>
                    <div className="text-white font-bold text-lg">{stat.value}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <a
                  href={telHref()}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl btn-primary font-bold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  {SITE.phone.display}
                </a>
                <a
                  href={waHref("Hi Kamoy Electrical — I’d like a free quote.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl whatsapp-btn text-white font-bold text-sm transition-all duration-300 hover:opacity-90 hover:scale-[1.02]"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.856L0 24l6.335-1.52A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.032-1.385l-.361-.214-3.735.896.938-3.632-.235-.374A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 flex flex-col items-center gap-2"
          style={{ transform: 'translateX(-50%)' }}
        >
          <span className="text-blue-200 text-xs font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-yellow-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
