import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus Thompson',
    role: 'Homeowner, Portmore',
    rating: 5,
    review: 'Kamoy and his team showed up within 45 minutes of my call during a late-night emergency. They fixed the wiring issue quickly and professionally. My family felt safe again within an hour. Absolutely incredible service!',
    initial: 'M',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'Sandra Williams',
    role: 'Property Manager, Kingston',
    rating: 5,
    review: 'I manage several properties and Kamoy Electrical is my go-to for everything electrical. Fair pricing, reliable scheduling, and quality workmanship every single time. Highly recommend to any property owner!',
    initial: 'S',
    color: 'from-purple-500 to-purple-600',
  },
  {
    name: 'Devon Reid',
    role: 'Small Business Owner',
    rating: 5,
    review: 'Had a complete panel upgrade done for my restaurant. They were professional, clean, and finished ahead of schedule. No disruption to my business. The work passed inspection on the first try. Outstanding!',
    initial: 'D',
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Paulette Brown',
    role: 'Homeowner, Old Harbour',
    rating: 5,
    review: 'The lighting installation they did for my home is absolutely beautiful. They took time to understand what I wanted and delivered beyond my expectations. Very knowledgeable and friendly team.',
    initial: 'P',
    color: 'from-rose-500 to-rose-600',
  },
  {
    name: 'Calvin Jackson',
    role: 'Contractor, Portmore',
    rating: 5,
    review: 'I subcontract all electrical work to Kamoy Electrical on my construction projects. They never miss a deadline, their work is always up to code, and my clients are always happy. A true professional outfit.',
    initial: 'C',
    color: 'from-orange-500 to-orange-600',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'star-filled' : 'text-gray-300'}`}
          fill={i < rating ? '#FFD700' : 'none'}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlay]);

  const prev = () => {
    setIsAutoPlay(false);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setIsAutoPlay(false);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-600 text-sm font-semibold mb-5">
            <Star className="w-4 h-4" fill="#ca8a04" />
            Customer Reviews
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-5 tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Trusted by Homeowners
            <span className="block mt-1" style={{ color: '#0B3C5D' }}>Across Portmore</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 star-filled" fill="#FFD700" />
              ))}
            </div>
            <span className="text-gray-700 font-semibold">4.8 out of 5</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-500">30+ verified reviews</span>
          </div>
        </motion.div>

        {/* Main Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="p-10 md:p-14 premium-card border border-white/80 rounded-3xl relative"
              >
                {/* Quote icon */}
                <div className="absolute top-8 right-8 text-slate-200">
                  <Quote className="w-16 h-16" />
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center shadow-xl`}>
                      <span className="text-white font-black text-3xl" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {testimonials[current].initial}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <StarRating rating={testimonials[current].rating} />
                    <blockquote className="text-gray-700 text-xl leading-relaxed mt-4 mb-6 italic">
                      "{testimonials[current].review}"
                    </blockquote>
                    <div>
                      <div className="text-gray-900 font-bold text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {testimonials[current].name}
                      </div>
                      <div className="text-gray-500 text-sm">{testimonials[current].role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={prev}
            className="w-12 h-12 rounded-2xl border-2 border-slate-200 hover:border-yellow-400 hover:bg-yellow-50 flex items-center justify-center text-gray-600 hover:text-yellow-600 transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAutoPlay(false); setCurrent(i); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-8 h-2.5 bg-yellow-400'
                      : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
            className="w-12 h-12 rounded-2xl border-2 border-slate-200 hover:border-yellow-400 hover:bg-yellow-50 flex items-center justify-center text-gray-600 hover:text-yellow-600 transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Mini cards below */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => { setIsAutoPlay(false); setCurrent(i); }}
              className={`p-3 rounded-2xl text-left border-2 transition-all duration-200 ${
                i === current
                  ? 'border-yellow-400 bg-yellow-50 shadow-md'
                  : 'border-slate-100 bg-slate-50 hover:border-slate-200'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white font-bold text-xs">{t.initial}</span>
                </div>
                <span className="text-gray-700 font-semibold text-xs truncate">{t.name.split(' ')[0]}</span>
              </div>
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-3 h-3 star-filled" fill="#FFD700" />
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
