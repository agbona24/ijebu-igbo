import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export const faqs = [
  {
    category: "About Ijebu-Igbo",
    question: "Is Ijebu-Igbo related to the Igbo ethnic group?",
    answer: [
      "No. Ijebu-Igbo is a Yoruba town in Ijebu-North Local Government Area of Ogun State, South-West Nigeria. The \"Igbo\" in its name is a Yoruba word for forest or bush, referring to the wooded terrain its hunter-founders settled — not the Igbo ethnic group of South-East Nigeria.",
      "Ijebu-Igbo's language, chieftaincy system, festivals and oriki are all Yoruba, closely related to neighbouring Ijebu-Ode but with its own distinct royal houses, quarters and traditions.",
    ],
  },
  {
    category: "About Ijebu-Igbo",
    question: "How many towns make up Ijebu-Igbo, and who leads them?",
    answer: [
      "Ijebu-Igbo is made up of seven towns, each with its own Town Oba, all under the paramount authority of the Orimolusi: Oke-Sopen (seat of the Orimolusi), Atikori, Japara, Ojowo, Oke-Agbo, Imope-Ijebu and Aparaki.",
      "Imope-Ijebu and Aparaki are the most recently recognised Town Obaships, joining the original five to bring the number of town Obas to seven.",
    ],
  },
  {
    category: "About This Archive",
    question: "Where does the information on this site come from?",
    answer: [
      "This archive draws on documented royal genealogies, chieftaincy records, published histories and the oral traditions of Ijebu-Igbo's own towns and royal houses.",
      "It is a living project — corrections, missing details, and better sources are always welcome. See 'Contribute a Record' below to get in touch.",
    ],
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: typeof faqs[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = `faq-${index}`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07, ease }}
      className="border-b border-foreground/15"
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          className="group flex w-full items-start gap-3 py-4 text-left sm:gap-5 sm:py-6"
        >
          <span className="w-8 shrink-0 pt-1 font-display text-lg italic text-gold-ink tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1">
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">{faq.category}</span>
            <span className="mt-1.5 block font-display text-[1.15rem] font-semibold leading-snug text-foreground group-hover:text-gold-ink sm:text-2xl">
              {faq.question}
            </span>
          </span>
          <Plus
            size={20}
            strokeWidth={1.5}
            aria-hidden
            className={`mt-2 shrink-0 text-gold-ink transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}
          />
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-5 sm:pb-7 sm:pl-[3.25rem] sm:pr-8">
              {faq.answer.map((para, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-foreground/75 sm:text-base">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ limit }: { limit?: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const visible = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section aria-labelledby="faq-title" className="section-padding bg-background">
      <div className="container-main grid gap-6 sm:gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="lg:col-span-4"
        >
          <p className="label-accent">Questions</p>
          <h2 id="faq-title" className="heading-section">Often asked</h2>
          <p className="text-body mt-3 sm:mt-5 max-w-sm">
            Answers to common questions about Ijebu-Igbo, its towns and Obas, and this archive.
          </p>
        </motion.div>

        <div className="border-t border-foreground/15 lg:col-span-8">
          {visible.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
