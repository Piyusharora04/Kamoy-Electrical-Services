import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickActionBar from './components/QuickActionBar';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import UrgencyCTA from './components/UrgencyCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import StickyCallBtn from './components/StickyCallBtn';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Quick Actions */}
      <QuickActionBar />

      {/* Stats */}
      <StatsBar />

      {/* Services */}
      <Services />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* Urgency CTA */}
      <UrgencyCTA />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating Chatbot */}
      <Chatbot />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Call Button */}
      <StickyCallBtn />
    </div>
  );
}
