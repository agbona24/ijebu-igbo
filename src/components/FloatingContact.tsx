import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MessageCircle, X } from "lucide-react";
import { SITE_CONTACT, whatsappLink } from "@/config/site";

const STYLE = "bg-royal hover:bg-royal/90 active:bg-royal/95 border border-accent/30";

/** Only the channels filled in in src/config/site.ts; with none set the button is not shown. */
const contactOptions = [
  SITE_CONTACT.phone && { icon: Phone, label: "Call Us", href: `tel:${SITE_CONTACT.phone.replace(/[^+\d]/g, "")}` },
  SITE_CONTACT.email && { icon: Mail, label: "Email", href: `mailto:${SITE_CONTACT.email}` },
  SITE_CONTACT.whatsapp && { icon: MessageCircle, label: "WhatsApp", href: whatsappLink() },
]
  .filter((o) => !!o)
  .map((o, i) => ({ ...o, color: STYLE, delay: 0.1 + i * 0.05 }));

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  if (!contactOptions.length) return null;

  // One way to get in touch needs no menu: the button goes straight there.
  if (contactOptions.length === 1) {
    const only = contactOptions[0];
    return (
      <a
        href={only.href}
        {...(only.label === "WhatsApp" && { target: "_blank", rel: "noopener noreferrer" })}
        aria-label={only.label === "WhatsApp" ? "Chat with us on WhatsApp" : only.label}
        className="fixed bottom-32 right-4 z-40 mb-[env(safe-area-inset-bottom)] flex h-11 w-11 items-center justify-center rounded-full bg-accent text-charcoal shadow-lg transition-transform active:scale-95 sm:bottom-24 sm:right-6 sm:h-14 sm:w-14"
      >
        <only.icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
      </a>
    );
  }

  return (
    <div className="fixed bottom-32 right-4 sm:bottom-24 sm:right-6 z-50 flex flex-col items-end gap-3 safe-area-bottom">
      {/* Contact options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-2 sm:gap-3 mb-2"
          >
            {contactOptions.map((option) => (
              <motion.a
                key={option.label}
                href={option.href}
                target={option.label === "WhatsApp" ? "_blank" : undefined}
                rel={option.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: option.delay }}
                className={`flex items-center gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-white shadow-lg ${option.color} transition-all duration-200 touch-manipulation active:scale-95`}
              >
                <option.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-sm sm:text-base font-medium whitespace-nowrap">
                  {option.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main toggle button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 touch-manipulation ${
          isOpen
            ? "bg-charcoal text-white rotate-0"
            : "bg-accent text-charcoal hover:bg-accent/90"
        }`}
        whileTap={{ scale: 0.9 }}
        aria-label={isOpen ? "Close contact menu" : "Open contact menu"}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
            </motion.div>
          ) : (
            <motion.div
              key="contact"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <Phone className="w-6 h-6 sm:w-7 sm:h-7" />
              {/* Pulse ring */}
              <span className="absolute -inset-1 rounded-full bg-accent/30 animate-ping" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
