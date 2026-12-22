/**
 * Public contact details and social channels. Leave a value empty until the
 * real one is confirmed: empty entries are hidden or shown as "coming soon",
 * never as placeholders.
 */
export const SITE_CONTACT = {
  email: "info@ijebu-igbo.com",
  phone: "",
  whatsapp: "+234 706 971 6822",
  address: "Ijebu-Igbo, Ijebu-North Local Government Area, Ogun State, Nigeria",
};

/** Opens a WhatsApp chat with the archive, optionally with a message filled in. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE_CONTACT.whatsapp.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const SOCIAL_LINKS: { label: string; href: string }[] = [
  // { label: "Facebook", href: "https://facebook.com/..." },
];

/** Newsletter sign-up is switched on once a mailing provider is connected. */
export const NEWSLETTER_ENABLED = false;

/**
 * Where contributions and messages are delivered. Set VITE_SUBMISSIONS_ENDPOINT
 * to a form backend that accepts a JSON POST (for example Formspree or
 * Web3Forms) and the contact form sends there. Without one, the form opens
 * WhatsApp or the visitor's email app with the message filled in, whichever
 * they choose; with neither set, it lets them copy their submission. It never pretends to have sent anything.
 */
export const SUBMISSIONS_ENDPOINT: string = import.meta.env.VITE_SUBMISSIONS_ENDPOINT ?? "";
