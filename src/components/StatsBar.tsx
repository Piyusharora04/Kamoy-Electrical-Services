import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: '30+', label: 'Happy Customers', icon: '😊' },
  { value: '4.8', label: 'Star Rating', icon: '⭐' },
  { value: '< 1hr', label: 'Response Time', icon: '⚡' },
  { value: '5+', label: 'Years Experience', icon: '🏆' },
  { value: '100%', label: 'Satisfaction Rate', icon: '✅' },
];

export default function StatsBar() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-6 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-0 md:divide-x md:divide-slate-200">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-8 py-2"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div
                className="text-2xl md:text-3xl font-black"
                style={{ color: '#0B3C5D', fontFamily: 'Poppins, sans-serif' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
