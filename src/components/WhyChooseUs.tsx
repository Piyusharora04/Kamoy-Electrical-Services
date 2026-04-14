import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Clock, Award, DollarSign, ShieldCheck, Zap } from 'lucide-react';
import { telHref } from '../lib/site';

const features = [
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Fast Response Time',
    description: 'We arrive within 1 hour for emergencies. No waiting around — we respect your time and urgency.',
    stat: '< 1hr',
    statLabel: 'Avg. Response',
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Experienced Technicians',
    description: 'Fully licensed and certified electricians with years of hands-on experience across residential and commercial projects.',
    stat: '5+',
    statLabel: 'Years Experience',
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: 'Transparent Pricing',
    description: 'No hidden fees, no surprises. You get a clear, upfront quote before any work begins. Honest pricing you can trust.',
    stat: '100%',
    statLabel: 'Transparent',
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: '24/7 Emergency Service',
    description: 'Electrical emergencies don\'t wait for business hours. Neither do we. We\'re on call around the clock, every day.',
    stat: '24/7',
    statLabel: 'Always Available',
  },
];

export default function WhyChooseUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="why-us" className="py-24 md:py-32 bg-navy-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 50%, rgba(255,215,0,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(255,215,0,0.15) 0%, transparent 50%)`,
          }}
        />
      </div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm font-semibold mb-5">
            <Zap className="w-4 h-4" />
            Why Choose Kamoy
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            The Electrician You Can{" "}
            <span className="gradient-text">Actually Trust</span>
          </h2>
          <p className="text-blue-200 text-lg leading-relaxed">
            We don't just fix electrical problems — we build lasting relationships based on quality work and honest service.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white/5 border border-white/10 hover:border-yellow-400/40 rounded-3xl p-7 text-center transition-all duration-300 cursor-default"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Icon */}
                <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-400/5 border border-yellow-400/20 items-center justify-center text-yellow-400 mb-5 group-hover:from-yellow-400/30 transition-all duration-300">
                  {feature.icon}
                </div>

                {/* Stat */}
                <div className="mb-4">
                  <div className="text-3xl font-black gradient-text" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {feature.stat}
                  </div>
                  <div className="text-yellow-400/70 text-xs font-medium uppercase tracking-wide">
                    {feature.statLabel}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-navy-900" style={{ color: '#0B3C5D' }} />
            </div>
            <div>
              <div className="text-white font-bold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                100% Satisfaction Guarantee
              </div>
              <div className="text-blue-200 text-sm">Not happy with our work? We'll make it right — no questions asked.</div>
            </div>
          </div>
          <motion.a
            href={telHref()}
            className="flex-shrink-0 px-8 py-3.5 rounded-2xl btn-primary font-bold text-sm shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Call Us Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
