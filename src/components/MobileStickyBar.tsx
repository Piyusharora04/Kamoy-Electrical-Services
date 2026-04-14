import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { telHref, waHref } from "../lib/site";

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-50 md:hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
          <div className="px-4 pb-4 pt-2">
            <div className="pointer-events-auto mx-auto max-w-md rounded-3xl border border-white/60 bg-white/85 backdrop-blur-xl shadow-2xl">
              <div className="grid grid-cols-2 gap-2 p-2">
                <a
                  href={telHref()}
                  className="flex items-center justify-center gap-2 rounded-2xl btn-primary py-3.5 text-sm font-extrabold shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={waHref("Hi Kamoy Electrical — I need help.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl whatsapp-btn py-3.5 text-sm font-extrabold text-white shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

