import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Phone, Send, ChevronLeft, Zap } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { SITE, telHref } from '../lib/site';

type Step =
  | 'menu'
  | 'quote-service'
  | 'quote-phone'
  | 'quote-confirm'
  | 'book-time'
  | 'book-details'
  | 'book-confirm-user'
  | 'book-confirm'
  | 'emergency'
  | 'faq';

type Message = {
  from: 'bot' | 'user';
  text: string;
};

const faqs = [
  { q: 'What areas do you serve?', a: 'We serve Portmore, Kingston, Old Harbour, and all surrounding parishes in Jamaica.' },
  { q: 'Are you licensed?', a: 'Yes! We are fully licensed and insured electricians with years of experience.' },
  { q: 'How fast can you respond?', a: 'For emergencies, we typically arrive within 1 hour. Standard jobs are scheduled same or next day.' },
  { q: 'Do you offer free quotes?', a: 'Yes, all estimates are completely free with no obligation!' },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('menu');
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: "Hi there! 👋 I'm your Kamoy Electrical assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState('');
  const [tempData, setTempData] = useState<{ service?: string; phone?: string; time?: string; details?: string }>({});
  const [faqIndex, setFaqIndex] = useState<number | null>(null);
  const [unread, setUnread] = useState(1);
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, messages]);

  const addMessage = (from: 'bot' | 'user', text: string) => {
    if (from === 'bot') {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [...prev, { from, text }]);
      }, 1000 + text.length * 20); // Simulate typing speed
    } else {
      setMessages((prev) => [...prev, { from, text }]);
    }
  };

  const handleMenu = (option: number) => {
    if (option === 1) {
      addMessage('user', 'Get a Quote');
      addMessage('bot', 'Great! What service do you need a quote for? (e.g., Electrical Repairs, Wiring, Panel Upgrade, Lighting)');
      setStep('quote-service');
    } else if (option === 2) {
      addMessage('user', 'Book a Service');
      addMessage('bot', 'Perfect! What time works best for you? (e.g., "Tomorrow morning", "Saturday afternoon")');
      setStep('book-time');
    } else if (option === 3) {
      addMessage('user', '⚡ Emergency Help');
      addMessage('bot', '🚨 This sounds urgent! Please call us immediately for emergency assistance. Our team is standing by 24/7.');
      setStep('emergency');
    } else if (option === 4) {
      addMessage('user', 'Chat with us');
      addMessage('bot', 'Sure! Here are some common questions. Tap one to get an instant answer:');
      setStep('faq');
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const val = input.trim();
    setInput('');

    if (step === 'quote-service') {
      addMessage('user', val);
      setTempData((d) => ({ ...d, service: val }));
      addMessage('bot', `Got it! You need a quote for: ${val}. What's the best phone number to reach you?`);
      setStep('quote-phone');
    } else if (step === 'quote-phone') {
      addMessage('user', val);
      setTempData((d) => ({ ...d, phone: val }));
      addMessage('bot', `✅ Perfect! We'll call you at ${val} within 30 minutes with your free quote for ${tempData.service}. Is there anything else?`);
      setStep('quote-confirm');
    } else if (step === 'book-time') {
      addMessage('user', val);
      setTempData((d) => ({ ...d, time: val }));
      addMessage('bot', `Got it — ${val}. Can you briefly describe what you need done?`);
      setStep('book-details');
    } else if (step === 'book-details') {
      addMessage('user', val);
      setTempData((d) => ({ ...d, details: val }));
      addMessage('bot', `Got it — ${val}. Confirm booking for ${tempData.time}? (Yes/No)`);
      setStep('book-confirm-user');
    } else if (step === 'book-confirm-user') {
      addMessage('user', val);
      if (val.toLowerCase().includes('yes') || val.toLowerCase().includes('confirm')) {
        // Send email
        emailjs.send(
          'your_service_id', // Replace with your EmailJS service ID
          'your_template_id', // Replace with your EmailJS template ID
          {
            to_email: 'mail1@gmail.com',
            subject: 'New Booking Confirmed',
            message: `New booking confirmed:\nTime: ${tempData.time}\nDetails: ${tempData.details}`,
          },
          'your_public_key' // Replace with your EmailJS public key
        ).then(() => {
          addMessage('bot', `✅ Booking confirmed! We'll see you at ${tempData.time}. We'll call you shortly to finalize. Is there anything else?`);
          setStep('book-confirm');
        }).catch(() => {
          addMessage('bot', `✅ Booking confirmed! We'll see you at ${tempData.time}. We'll call you shortly to finalize. Is there anything else?`);
          setStep('book-confirm');
        });
      } else {
        addMessage('bot', 'Booking cancelled. How else can I help you?');
        setStep('menu');
      }
    } else if (step === 'faq') {
      addMessage('user', val);
      addMessage('bot', `I'm not sure about that. For specific questions, please call us at ${SITE.phone.display} and we'll be happy to help!`);
    }
  };

  const showInputSteps: Step[] = ['quote-service', 'quote-phone', 'book-time', 'book-details', 'book-confirm-user'];
  const showInput = showInputSteps.includes(step);
  const canGoBack = step !== 'menu';

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-navy-gradient shadow-2xl flex items-center justify-center text-white ring-1 ring-white/30"
        style={{ background: 'linear-gradient(135deg, #0B3C5D 0%, #072d47 100%)' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', bounce: 0.5 }}
      >
        <div className="absolute inset-0 rounded-2xl border-2 border-yellow-400/50 animate-pulse" />
        {open ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
        {!open && unread > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 text-gray-900 text-xs font-black rounded-full flex items-center justify-center"
          >
            {unread}
          </motion.div>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed right-2 sm:right-6 bottom-[5.5rem] sm:bottom-28 z-50 w-[calc(100vw-1rem)] sm:w-[23rem] md:w-[25rem] lg:w-[26rem] h-[70vh] max-h-[38rem] min-h-[26rem] chatbot-container rounded-3xl overflow-hidden border border-white/60 flex flex-col"
            style={{ background: '#fff' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 p-4 bg-navy-gradient" style={{ background: 'linear-gradient(135deg, #0B3C5D 0%, #072d47 100%)' }}>
              {canGoBack && (
                <button
                  onClick={() => { setStep('menu'); }}
                  className="text-blue-300 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5" style={{ color: '#0B3C5D' }} fill="#0B3C5D" />
              </div>
              <div className="flex-1">
                <div className="text-white font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>Kamoy Electrical</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-xs">Online now</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-blue-300 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-slate-50 to-white">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.from === 'user'
                        ? 'bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 shadow-md border border-slate-100 rounded-bl-sm'
                    }`}
                    style={msg.from === 'user' ? { background: 'linear-gradient(135deg, #0B3C5D, #072d47)' } : {}}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Action Area */}
            <div className="p-4 border-t border-slate-100 bg-white">
              {/* Menu Options */}
              {step === 'menu' && (
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { num: 1, label: '📋 Get a Quote', color: 'bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-800' },
                    { num: 2, label: '📅 Book Service', color: 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-800' },
                    { num: 3, label: '⚡ Emergency', color: 'bg-red-50 hover:bg-red-100 border-red-200 text-red-800' },
                    { num: 4, label: '💬 Chat with Us', color: 'bg-green-50 hover:bg-green-100 border-green-200 text-green-800' },
                  ].map((opt) => (
                    <motion.button
                      key={opt.num}
                      onClick={() => handleMenu(opt.num)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-left transition-colors ${opt.color}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Emergency */}
              {step === 'emergency' && (
                <div className="space-y-3">
                  <motion.a
                    href={telHref()}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl btn-primary font-bold text-sm glow-yellow"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Phone className="w-4 h-4" />
                    Call Now — {SITE.phone.display}
                  </motion.a>
                  <button
                    onClick={() => setStep('menu')}
                    className="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ← Back to menu
                  </button>
                </div>
              )}

              {/* FAQ */}
              {step === 'faq' && (
                <div className="space-y-2">
                  {faqIndex === null ? (
                    faqs.map((faq, i) => (
                      <motion.button
                        key={i}
                        onClick={() => {
                          setFaqIndex(i);
                          addMessage('user', faq.q);
                          addMessage('bot', faq.a);
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs text-gray-700 hover:text-blue-800 font-medium transition-all"
                        whileHover={{ x: 3 }}
                      >
                        {faq.q}
                      </motion.button>
                    ))
                  ) : (
                    <button
                      onClick={() => { setFaqIndex(null); }}
                      className="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      ← See more questions
                    </button>
                  )}
                </div>
              )}

              {/* Confirm steps */}
              {(step === 'quote-confirm' || step === 'book-confirm') && (
                <div className="space-y-2">
                  <motion.a
                    href={telHref()}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl btn-primary font-bold text-sm"
                    whileHover={{ scale: 1.02 }}
                  >
                    <Phone className="w-4 h-4" />
                    Call Us Now
                  </motion.a>
                  <button
                    onClick={() => { setStep('menu'); setMessages([{ from: 'bot', text: "Hi again! 👋 How else can I help you?" }]); }}
                    className="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Start over
                  </button>
                </div>
              )}

              {/* Input */}
              {showInput && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type your answer..."
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-yellow-400 focus:outline-none text-sm text-gray-900 placeholder-gray-400 transition-colors"
                    autoFocus
                  />
                  <motion.button
                    onClick={handleSend}
                    className="w-10 h-10 rounded-xl btn-primary flex items-center justify-center flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
