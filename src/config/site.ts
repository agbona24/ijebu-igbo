/**
 * Public contact details and social channels. Leave a value empty until the
 * real one is confirmed: empty entries are hidden or shown as "coming soon",
 * never as placeholders.
 */
export const SITE_CONTACT = {
  email: "",
  phone: "",
  whatsapp: "",
  address: "Ijebu-Igbo, Ijebu-North Local Government Area, Ogun State, Nigeria",
};

export const SOCIAL_LINKS: { label: string; href: string }[] = [
  // { label: "Facebook", href: "https://facebook.com/..." },
];

/** Newsletter sign-up is switched on once a mailing provider is connected. */
export const NEWSLETTER_ENABLED = false;

/**
 * Where contributions and messages are delivered. Set VITE_SUBMISSIONS_ENDPOINT
 * to a form backend that accepts a JSON POST (for example Formspree or
 * Web3Forms) and the contact form sends there. Without one, the form opens the
 * visitor's email app addressed to SITE_CONTACT.email; with neither, it lets
 * them copy their submission. It never pretends to have sent anything.
 */
export const SUBMISSIONS_ENDPOINT: string = import.meta.env.VITE_SUBMISSIONS_ENDPOINT ?? "";
