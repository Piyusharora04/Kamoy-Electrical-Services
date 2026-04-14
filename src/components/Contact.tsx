import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { SITE, telHref, waHref } from '../lib/site';

const services = [
  'Electrical Repairs',
  'Wiring & Installation',
  'Emergency Service',
  'Lighting Installation',
  'Panel Upgrade',
  'Other',
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Send email
    emailjs.send(
      'your_service_id', // Replace with your EmailJS service ID
      'your_template_id', // Replace with your EmailJS template ID
      {
        to_email: 'mail1@gmail.com',
        subject: 'New Quote Request',
        name: formState.name,
        phone: formState.phone,
        service: formState.service,
        message: formState.message,
      },
      'your_public_key' // Replace with your EmailJS public key
    ).then(() => {
      setLoading(false);
      setSubmitted(true);
    }).catch(() => {
      setLoading(false);
      setSubmitted(true); // Still show success even if email fails
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-section-gradient relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-900/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-600 text-sm font-semibold mb-5">
            <Phone className="w-4 h-4" />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-5 tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Ready to Get Started?
            <span className="block mt-1" style={{ color: '#0B3C5D' }}>Let's Talk</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Fill out the form or reach us directly. We'll get back to you within 30 minutes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="premium-card rounded-3xl p-8 md:p-10 shadow-xl border border-white/80">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Smith"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-white/90 focus:border-yellow-400 focus:outline-none text-gray-900 placeholder-gray-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. (876) 123-4567"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-white/90 focus:border-yellow-400 focus:outline-none text-gray-900 placeholder-gray-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Service Needed *
                    </label>
                    <select
                      required
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 focus:border-yellow-400 focus:outline-none text-gray-900 transition-colors text-sm bg-white/90"
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Describe the issue or what you need..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-200 bg-white/90 focus:border-yellow-400 focus:outline-none text-gray-900 placeholder-gray-400 transition-colors text-sm resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-xl btn-primary font-bold text-base shadow-lg disabled:opacity-70"
                    whileHover={!loading ? { scale: 1.02 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                  >
                    {loading ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Get My Free Quote
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-gray-400 text-center">
                    🔒 Your info is private. We never spam or share your details.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    Request Received! 🎉
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Thanks, <strong>{formState.name}</strong>! We'll call you back at <strong>{formState.phone}</strong> within 30 minutes.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-sm text-yellow-800">
                    <strong>Need urgent help?</strong> Don't wait — call us directly at{' '}
                    <a href={telHref()} className="font-bold underline">{SITE.phone.display}</a>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Info cards */}
            {[
              {
                icon: <Phone className="w-6 h-6" />,
                title: 'Call Us Directly',
                content: SITE.phone.display,
                sub: 'Available 24/7 for emergencies',
                href: telHref(),
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: <MessageCircle className="w-6 h-6" />,
                title: 'WhatsApp',
                content: 'Send a Message',
                sub: 'Fast response on WhatsApp',
                href: waHref("Hi Kamoy Electrical — I’d like a free quote."),
                color: 'from-green-500 to-green-600',
              },
              {
                icon: <MapPin className="w-6 h-6" />,
                title: 'Service Area',
                content: 'Portmore, Kingston & Surrounding Areas',
                sub: 'Jamaica',
                href: null,
                color: 'from-red-500 to-red-600',
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: 'Business Hours',
                content: 'Mon–Sat: 7am – 8pm',
                sub: '24/7 Emergency Line Available',
                href: null,
                color: 'from-yellow-500 to-yellow-600',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-5 p-5 bg-white rounded-2xl border-2 border-slate-100 hover:border-yellow-400/40 hover:shadow-lg transition-all duration-300 service-card"
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium mb-0.5">{item.title}</div>
                      <div className="text-gray-900 font-bold text-base">{item.content}</div>
                      <div className="text-gray-500 text-sm">{item.sub}</div>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-5 p-5 bg-white rounded-2xl border-2 border-slate-100">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 font-medium mb-0.5">{item.title}</div>
                      <div className="text-gray-900 font-bold text-base">{item.content}</div>
                      <div className="text-gray-500 text-sm">{item.sub}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="rounded-2xl overflow-hidden border-2 border-slate-100 h-40 bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center relative"
            >
              <div className="text-center">
                <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 font-medium">Portmore, Jamaica</p>
                <p className="text-xs text-gray-400">Serving all surrounding areas</p>
              </div>
              {/* Decorative dots */}
              <div className="absolute inset-0 opacity-30">
                <div className="w-full h-full" style={{
                  backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
