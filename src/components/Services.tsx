import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Wrench, Zap, AlertTriangle, Lightbulb, LayoutGrid, ChevronRight } from 'lucide-react';

const services = [
  {
    icon: <Wrench className="w-7 h-7" />,
    title: 'Electrical Repairs',
    description: 'Fast diagnosis and repair of faulty wiring, outlets, switches, and all electrical faults. We fix it right the first time.',
    color: 'from-blue-500/20 to-blue-600/10',
    border: 'border-blue-500/20',
    iconBg: 'from-blue-500 to-blue-600',
    badge: null,
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: 'Wiring & Installation',
    description: 'Complete electrical wiring for new builds, renovations, and extensions. Compliant with all local codes and safety standards.',
    color: 'from-yellow-500/20 to-yellow-400/10',
    border: 'border-yellow-400/20',
    iconBg: 'from-yellow-400 to-yellow-500',
    badge: null,
  },
  {
    icon: <AlertTriangle className="w-7 h-7" />,
    title: 'Emergency Services',
    description: 'Power outage? Electrical fire risk? We respond immediately — day or night — to protect your home and family.',
    color: 'from-red-500/20 to-orange-500/10',
    border: 'border-red-400/30',
    iconBg: 'from-red-500 to-red-600',
    badge: '24/7 Emergency',
  },
  {
    icon: <Lightbulb className="w-7 h-7" />,
    title: 'Lighting Installation',
    description: 'Upgrade your space with modern LED lighting, outdoor security lights, and smart lighting solutions for any room.',
    color: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/20',
    iconBg: 'from-purple-500 to-purple-600',
    badge: null,
  },
  {
    icon: <LayoutGrid className="w-7 h-7" />,
    title: 'Panel Upgrades',
    description: 'Old breaker box? We upgrade electrical panels to handle modern power demands safely and efficiently. Future-proof your home.',
    color: 'from-green-500/20 to-green-600/10',
    border: 'border-green-500/20',
    iconBg: 'from-green-500 to-green-600',
    badge: 'Most Popular',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative service-card group bg-white rounded-3xl p-8 border ${service.border} shadow-lg hover:shadow-2xl cursor-default`}
    >
      {/* Badge */}
      {service.badge && (
        <div className={`absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg ${
          service.badge === '24/7 Emergency'
            ? 'bg-gradient-to-r from-red-500 to-red-600'
            : 'bg-gradient-to-r from-green-500 to-green-600'
        }`}>
          {service.badge}
        </div>
      )}

      {/* Icon */}
      <div className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${service.iconBg} items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        {service.icon}
      </div>

      {/* Glow bg */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="relative">
        <h3 className="text-gray-900 font-bold text-xl mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {service.title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {service.description}
        </p>
        <div className="flex items-center gap-1 text-yellow-500 font-semibold text-sm group-hover:gap-2 transition-all duration-300">
          Learn More <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 md:py-32 bg-section-gradient relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, #FFD700 1px, transparent 1px), radial-gradient(circle at 80% 20%, #0B3C5D 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-600 text-sm font-semibold mb-5">
            <Zap className="w-4 h-4" />
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Everything Electrical,
            <span className="block" style={{ color: '#0B3C5D' }}>Done Perfectly</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            From emergency repairs to full installations — we handle it all with precision, speed, and professionalism.
          </p>
        </motion.div>

        {/* Grid - 5 cards: 3 top + 2 bottom centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 3).map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 lg:max-w-2xl lg:mx-auto">
          {services.slice(3).map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index + 3} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">Don't see what you need? We handle all electrical work.</p>
          <motion.a
            href="tel:+18761234567"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl btn-primary font-bold text-base shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Call For Custom Quote
            <ChevronRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
