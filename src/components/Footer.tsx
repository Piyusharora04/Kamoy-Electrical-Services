import { motion } from 'framer-motion';
import { Zap, Phone, MapPin, Mail } from 'lucide-react';
import { SITE, telHref } from '../lib/site';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Electrical Repairs',
  'Wiring & Installation',
  'Emergency Services',
  'Lighting Installation',
  'Panel Upgrades',
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-gradient relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-400/40 to-transparent" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center shadow-lg">
                <Zap className="w-5 h-5" style={{ color: '#0B3C5D' }} fill="#0B3C5D" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Kamoy <span style={{ color: '#FFD700' }}>Electrical</span>
                </div>
                <div className="text-xs text-blue-300">Services</div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Portmore's most trusted electrician. Fast, reliable, and professional electrical services for homes and businesses.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: <span className="text-xs font-bold">f</span>, href: '#' },
                { icon: <span className="text-xs font-bold">in</span>, href: '#' },
                { icon: <span className="text-xs font-bold">tw</span>, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-300 hover:text-yellow-400 hover:border-yellow-400/30 hover:bg-white/10 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-blue-200 hover:text-yellow-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-yellow-400/50 rounded-full group-hover:bg-yellow-400 transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNav('#services')}
                    className="text-blue-200 hover:text-yellow-400 text-sm transition-colors duration-200 flex items-center gap-2 group text-left"
                  >
                    <span className="w-1 h-1 bg-yellow-400/50 rounded-full group-hover:bg-yellow-400 transition-colors flex-shrink-0" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-base mb-5" style={{ fontFamily: 'Poppins, sans-serif' }}>Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href={telHref()} className="flex items-start gap-3 text-blue-200 hover:text-yellow-400 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400/20 transition-colors">
                    <Phone className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-300 mb-0.5">Phone</div>
                    <div className="text-sm font-semibold">{SITE.phone.display}</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-blue-200">
                  <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-300 mb-0.5">Location</div>
                    <div className="text-sm">Portmore, St. Catherine<br />Jamaica, W.I.</div>
                  </div>
                </div>
              </li>
              <li>
                <a href="mailto:info@kamoyelectrical.com" className="flex items-start gap-3 text-blue-200 hover:text-yellow-400 transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400/20 transition-colors">
                    <Mail className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-300 mb-0.5">Email</div>
                    <div className="text-sm">info@kamoyelectrical.com</div>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-blue-300 text-xs">
            © {new Date().getFullYear()} Kamoy Electrical Services. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-blue-400">
            <span>Licensed & Insured</span>
            <span className="w-1 h-1 bg-blue-500 rounded-full" />
            <span>Portmore, Jamaica</span>
            <span className="w-1 h-1 bg-blue-500 rounded-full" />
            <a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
