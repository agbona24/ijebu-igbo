import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2, ChevronRight, Copy, Mail, MessageCircle, MapPin, Send, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import { EASE, Reveal } from "@/components/site/primitives";
import { Tilt3D, lift } from "@/components/site/cinema";
import { CONTRIBUTION_TYPES, findType, type ContributionType, type Field } from "@/data/contributions";
import { SITE_CONTACT, SUBMISSIONS_ENDPOINT, whatsappLink } from "@/config/site";
import { TOWNS } from "@/data/towns";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

/**
 * CONTACT & CONTRIBUTE
 *
 * /contact                                  a message to the editors
 * /contact?topic=contribution&type=<key>    a guided contribution for that type
 *
 * Built on theme tokens only, so it reads the same in light and dark mode.
 * Delivery is honest: it posts to SUBMISSIONS_ENDPOINT when one is set,
 * otherwise opens WhatsApp or the visitor's email app, otherwise offers to copy the
 * submission. It never claims to have sent something it has not.
 */

const GENERAL_SUBJECTS = ["A question about the archive", "Partnership or sponsorship", "Media and press", "Events", "Something else"];
const HOMES = [...TOWNS.map((t) => t.name), "Elsewhere in Nigeria", "Diaspora"];

type Values = Record<string, string | boolean | string[]>;
type Outcome = "sent" | "mail" | "whatsapp" | null;

/* ── Delivery ─────────────────────────────────────────────────────────── */

function compose(subject: string, values: Values, labels: Record<string, string>) {
  const lines = Object.entries(values)
    .filter(([, v]) => (Array.isArray(v) ? v.length : v !== "" && v !== false))
    .map(([k, v]) => `${labels[k] ?? k}: ${Array.isArray(v) ? v.join(", ") : v === true ? "Yes" : v}`);
  return `${subject}\n\n${lines.join("\n")}`;
}

const BY_WHATSAPP = !SUBMISSIONS_ENDPOINT && Boolean(SITE_CONTACT.whatsapp);

async function deliver(subject: string, values: Values, labels: Record<string, string>, byEmail = false): Promise<Outcome | "copy"> {
  if (SUBMISSIONS_ENDPOINT) {
    const res = await fetch(SUBMISSIONS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: subject, ...values }),
    });
    if (!res.ok) throw new Error(`Submission failed (${res.status})`);
    return "sent";
  }
  const body = compose(subject, values, labels);
  if (BY_WHATSAPP && !byEmail) {
    const url = whatsappLink(body);
    // Where new tabs are blocked, go to WhatsApp in this one.
    if (!window.open(url, "_blank")) window.location.href = url;
    return "whatsapp";
  }
  if (SITE_CONTACT.email) {
    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "mail";
  }
  await navigator.clipboard.writeText(body);
  return "copy";
}

const CAN_SEND = Boolean(SUBMISSIONS_ENDPOINT || BY_WHATSAPP || SITE_CONTACT.email);

/* ── Form controls ────────────────────────────────────────────────────── */

const inputCls =
  "w-full rounded-sm border border-border bg-background px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 " +
  "transition-colors focus:border-[hsl(var(--gold))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold)/0.25)]";

function Label({ children, required, htmlFor }: { children: ReactNode; required?: boolean; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/80">
      {children}
      {required && <span className="ml-1 text-gold-ink">*</span>}
    </label>
  );
}

function FieldInput({ f, value, set }: { f: Field; value: Values[string]; set: (v: Values[string]) => void }) {
  const id = `f-${f.name}`;
  if (f.kind === "check") {
    return (
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground/85">
        <input
          id={id}
          type="checkbox"
          checked={value === true}
          onChange={(e) => set(e.target.checked)}
          required={f.required}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--gold))]"
        />
        <span>
          {f.label}
          {f.required && <span className="ml-1 text-gold-ink">*</span>}
        </span>
      </label>
    );
  }
  if (f.kind === "chips") {
    const list = Array.isArray(value) ? value : [];
    return (
      <fieldset>
        <legend className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/80">{f.label}</legend>
        <div className="flex flex-wrap gap-2">
          {f.options!.map((o) => {
            const on = list.includes(o);
            return (
              <button
                key={o}
                type="button"
                aria-pressed={on}
                onClick={() => set(on ? list.filter((x) => x !== o) : [...list, o])}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border px-3.5 text-[13px] transition-colors",
                  on
                    ? "border-[hsl(var(--gold))] bg-[hsl(var(--gold)/0.12)] text-foreground"
                    : "border-border text-foreground/75 hover:border-[hsl(var(--gold)/0.6)]",
                )}
              >
                {on && <Check size={13} className="text-gold-ink" aria-hidden />}
                {o}
              </button>
            );
          })}
        </div>
      </fieldset>
    );
  }
  return (
    <div>
      <Label htmlFor={id} required={f.required}>
        {f.label}
      </Label>
      {f.kind === "select" ? (
        <select id={id} value={String(value ?? "")} onChange={(e) => set(e.target.value)} required={f.required} className={inputCls}>
          <option value="">Choose…</option>
          {f.options!.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : f.kind === "textarea" ? (
        <textarea id={id} rows={5} value={String(value ?? "")} onChange={(e) => set(e.target.value)} required={f.required} placeholder={f.placeholder} className={cn(inputCls, "resize-y")} />
      ) : (
        <input id={id} value={String(value ?? "")} onChange={(e) => set(e.target.value)} required={f.required} placeholder={f.placeholder} className={inputCls} />
      )}
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-8 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="mb-6 flex items-baseline gap-4" aria-hidden>
        <span className="font-display text-3xl italic text-gold-ink">{n}</span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-foreground">{title}</span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/* ── The 3D visual in the hero ───────────────────────────────────────── */

function Waveform() {
  const reduce = useReducedMotion();
  const bars = [0.35, 0.7, 0.5, 0.95, 0.6, 0.8, 0.4, 0.9, 0.55, 0.75, 0.3, 0.65, 0.85, 0.45, 0.7, 0.5, 0.9, 0.35];
  return (
    <div className="flex h-12 items-center gap-[3px]" aria-hidden>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-[hsl(var(--gold-light))]"
          style={{ height: `${h * 100}%` }}
          animate={reduce ? undefined : { scaleY: [1, 0.35 + ((i * 37) % 60) / 100, 1] }}
          transition={{ duration: 1.1 + (i % 5) * 0.18, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function HeroVisual({ type }: { type?: ContributionType }) {
  const Icon = type?.icon ?? Mail;
  const src = type?.backdrop ?? "/images/places/ijebu-igbo-arch-sunset-1200.webp";
  return (
    <Tilt3D max={9} className="mx-auto w-full max-w-[420px]">
      <div className="relative aspect-[16/10] bg-black sm:aspect-[4/5] shadow-[0_60px_100px_-40px_rgba(0,0,0,0.9)]">
        <AnimatePresence mode="sync">
          <motion.img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.85, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
        </AnimatePresence>
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" aria-hidden />
        <span className="absolute inset-3 border border-white/25" aria-hidden />
      </div>
      {/* Floating layers */}
      <span
        aria-hidden
        style={lift(90)}
        className="absolute left-6 top-6 flex h-12 w-12 sm:-left-5 sm:top-8 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-royal text-[hsl(var(--gold-light))] shadow-[0_25px_45px_-15px_rgba(0,0,0,0.85),inset_0_0_0_1px_hsl(var(--gold)/0.6)]"
      >
        <Icon strokeWidth={1.4} className="h-5 w-5 sm:h-[30px] sm:w-[30px]" />
      </span>
      <div aria-hidden style={lift(60)} className="absolute inset-x-6 bottom-6">
        {type?.key === "oral-history" && <Waveform />}
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[hsl(var(--gold-light))]">
          {type ? type.label : "The editors"}
        </p>
        <p className="mt-1 font-display text-2xl leading-tight text-white">
          {type ? "Kept in the record, credited to you" : "Read by people who know the towns"}
        </p>
      </div>
    </Tilt3D>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────── */

export default function ContactPage() {
  const [params, setParams] = useSearchParams();
  const contributing = params.get("topic") === "contribution";
  const type = contributing ? findType(params.get("type") ?? "") : undefined;
  const record = params.get("record") ?? "";

  const [values, setValues] = useState<Values>({});
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);

  // A new type starts a fresh form, keeping the visitor's own details.
  useEffect(() => {
    setValues((v) => ({ name: v.name ?? "", email: v.email ?? "", phone: v.phone ?? "", home: v.home ?? "", ...(record ? { record } : {}) }));
    setOutcome(null);
  }, [type?.key, contributing, record]);

  const set = (k: string) => (v: Values[string]) => setValues((s) => ({ ...s, [k]: v }));
  const pick = (key: string) => {
    setParams({ topic: "contribution", type: key }, { replace: true });
    document.getElementById("form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const labels = useMemo(() => {
    const m: Record<string, string> = {
      name: "Name", email: "Email", phone: "Phone / WhatsApp", home: "Town", subject: "Subject",
      message: type?.messageLabel ?? "Message", credit: "Credit", reviewConsent: "Agrees to editorial review",
    };
    type?.fields.forEach((f) => (m[f.name] = f.label));
    return m;
  }, [type]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const byEmail = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email";
    const subject = contributing
      ? `Contribution: ${type?.label ?? "General"}${values.name ? ` from ${values.name}` : ""}`
      : `Message: ${values.subject || "General"}${values.name ? ` from ${values.name}` : ""}`;
    setBusy(true);
    try {
      const r = await deliver(subject, { type: type?.label ?? (contributing ? "General contribution" : "Message"), ...values }, { ...labels, type: "Type" }, byEmail);
      if (r === "copy") {
        toast({ title: "Copied to your clipboard", description: "Paste it into an email or message to the archive team." });
      } else {
        setOutcome(r);
        window.scrollTo({ top: (document.getElementById("form")?.offsetTop ?? 0) - 80, behavior: "smooth" });
      }
    } catch (err) {
      toast({ title: "That did not go through", description: "Please try again in a moment.", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  const main = CONTRIBUTION_TYPES.filter((t) => t.main);
  const more = CONTRIBUTION_TYPES.filter((t) => !t.main);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/contact" />

      <main id="main">
        {/* ── Hero ── always dark, in both themes */}
        <section className="grain relative isolate overflow-hidden bg-royal pb-10 pt-24 text-ivory sm:pb-20 sm:pt-36 lg:pb-28">
          <div className="container-main relative z-10 grid items-center gap-8 sm:gap-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[11px] sm:mb-8 uppercase tracking-[0.22em] text-white/50">
                <Link to="/" className="hover:text-[hsl(var(--gold-light))]">Home</Link>
                <ChevronRight size={12} aria-hidden />
                {contributing ? (
                  <>
                    <Link to="/contribute" className="hover:text-[hsl(var(--gold-light))]">Contribute</Link>
                    <ChevronRight size={12} aria-hidden />
                    <span className="text-white/80">{type?.label ?? "Send a record"}</span>
                  </>
                ) : (
                  <span className="text-white/80">Contact</span>
                )}
              </nav>
              <motion.div key={type?.key ?? (contributing ? "c" : "g")} initial={{ opacity: 0, y: 18, rotateX: 14, transformPerspective: 900 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.8, ease: EASE }}>
                <p className="label-accent on-dark">{contributing ? "Contribute to the archive" : "Contact the archive"}</p>
                <h1 className="font-display text-[clamp(2.3rem,1.3rem+4vw,5rem)] font-semibold leading-[1.02] text-ivory">
                  {contributing ? (
                    type ? type.title : <>Send a <span className="italic text-[hsl(var(--gold-light))]">record</span></>
                  ) : (
                    <>Get in <span className="italic text-[hsl(var(--gold-light))]">touch</span></>
                  )}
                </h1>
                <p className="mt-4 max-w-xl text-base sm:mt-6 sm:text-[17px] leading-relaxed text-white/75">
                  {contributing
                    ? type?.intro ?? "Photographs, oral histories, documents and corrections from the people who know Ijebu-Igbo best."
                    : "Questions, corrections, records to share or a partnership to propose: write to the archive's editors."}
                </p>
              </motion.div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] sm:mt-9 sm:gap-x-7 sm:gap-y-3 uppercase tracking-[0.18em] text-white/65">
                <li className="flex items-center gap-2"><ShieldCheck size={15} className="text-[hsl(var(--gold-light))]" aria-hidden /> Reviewed by editors</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-[hsl(var(--gold-light))]" aria-hidden /> Credited to you</li>
                <li className="flex items-center gap-2"><MapPin size={15} className="text-[hsl(var(--gold-light))]" aria-hidden /> Open to all Ijebu-Igbo</li>
              </ul>
            </div>
            <div className="lg:col-span-5">
              <HeroVisual type={type} />
            </div>
          </div>
        </section>

        {/* ── What would you like to share? ── */}
        <section className="border-b border-border bg-surface py-10 sm:py-16">
          <div className="container-main">
            <Reveal className="mb-5 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="label-accent">{contributing ? "Choose what you are sharing" : "Or contribute a record"}</p>
                <h2 className="font-display text-[clamp(1.7rem,1.2rem+1.6vw,2.4rem)] font-semibold leading-tight text-foreground">
                  What would you like to share?
                </h2>
              </div>
              {contributing && (
                <Link to="/contact" className="link-gold self-start text-foreground sm:self-auto">
                  Just send a message <ArrowRight size={13} aria-hidden />
                </Link>
              )}
            </Reveal>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
              {main.map((t, i) => {
                const on = type?.key === t.key;
                return (
                  <li key={t.key}>
                    <Reveal delay={i * 0.05} className="h-full">
                      <Tilt3D max={10} className="h-full">
                        <button
                          type="button"
                          onClick={() => pick(t.key)}
                          aria-pressed={on}
                          className={cn(
                            "group flex h-full w-full flex-col items-start gap-3 border p-4 sm:gap-6 text-left transition-colors [transform-style:preserve-3d] sm:p-6",
                            on
                              ? "border-[hsl(var(--gold))] bg-card shadow-[0_30px_60px_-35px_hsl(var(--gold)/0.7)]"
                              : "border-border bg-card/60 hover:border-[hsl(var(--gold)/0.6)] hover:bg-card",
                          )}
                        >
                          <span
                            style={lift(40)}
                            className={cn(
                              "flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
                              on ? "border-[hsl(var(--gold))] bg-[hsl(var(--gold))] text-royal" : "border-[hsl(var(--gold)/0.5)] text-gold-ink",
                            )}
                          >
                            <t.icon size={20} strokeWidth={1.6} aria-hidden />
                          </span>
                          <span style={lift(25)}>
                            <span className="block font-display text-lg font-semibold leading-tight text-foreground sm:text-xl">{t.label}</span>
                            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                              {on ? "Selected" : "Choose"}
                            </span>
                          </span>
                        </button>
                      </Tilt3D>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">More ways</span>
              {more.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => pick(t.key)}
                  aria-pressed={type?.key === t.key}
                  className={cn(
                    "inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-2 rounded-sm border px-3 text-[13px] transition-colors",
                    type?.key === t.key ? "border-[hsl(var(--gold))] text-foreground" : "border-border text-foreground/75 hover:border-[hsl(var(--gold)/0.6)]",
                  )}
                >
                  <t.icon size={14} className="text-gold-ink" aria-hidden /> {t.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── The form ── */}
        <section id="form" className="scroll-mt-20 bg-background py-10 sm:py-20">
          <div className="container-main grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {outcome ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, rotateX: -20, transformPerspective: 900 }}
                    animate={{ opacity: 1, rotateX: 0 }}
                    className="border border-border bg-card p-8 text-center sm:p-14"
                  >
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[hsl(var(--gold))] text-gold-ink">
                      {outcome === "sent" ? <CheckCircle2 size={28} aria-hidden /> : outcome === "whatsapp" ? <MessageCircle size={26} aria-hidden /> : <Mail size={26} aria-hidden />}
                    </span>
                    <h2 className="mt-6 font-display text-3xl font-semibold text-foreground">
                      {outcome === "sent" ? "Received, thank you" : outcome === "whatsapp" ? "Your message is ready to send" : "Your email is ready to send"}
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                      {outcome === "sent"
                        ? "The editors will review it and reply to you by email, usually within a few days."
                        : outcome === "whatsapp"
                        ? "WhatsApp has opened with your message filled in. Press send there to complete it, and attach any photos or documents in the same chat."
                        : "Your email app has opened with everything filled in. Press send there to complete your submission."}
                    </p>
                    <button type="button" onClick={() => setOutcome(null)} className="btn-outline mt-8">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key={`form-${type?.key ?? (contributing ? "c" : "g")}`}
                    onSubmit={submit}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="space-y-8 border border-border bg-card p-5 sm:space-y-10 shadow-[0_40px_80px_-60px_rgba(0,0,0,0.5)] sm:p-10"
                  >
                    {!CAN_SEND && (
                      <p className="border-l-2 border-[hsl(var(--gold))] bg-[hsl(var(--gold)/0.08)] px-4 py-3 text-sm text-foreground/85">
                        Online delivery is being set up. Fill in the form and use “Copy my submission” to paste it into a message to the archive team.
                      </p>
                    )}

                    <Step n="01" title="About you">
                      <FieldInput f={{ name: "name", label: "Full name", kind: "text", required: true, placeholder: "Your name" }} value={values.name} set={set("name")} />
                      <div>
                        <Label htmlFor="f-email" required={!BY_WHATSAPP}>Email</Label>
                        <input id="f-email" type="email" required={!BY_WHATSAPP} value={String(values.email ?? "")} onChange={(e) => set("email")(e.target.value)} placeholder={BY_WHATSAPP ? "Optional" : "you@example.com"} className={inputCls} />
                      </div>
                      <FieldInput f={{ name: "phone", label: "Phone / WhatsApp", kind: "text", placeholder: "Optional" }} value={values.phone} set={set("phone")} />
                      <FieldInput f={{ name: "home", label: "Your town", kind: "select", options: HOMES }} value={values.home} set={set("home")} />
                    </Step>

                    <Step n="02" title={contributing ? (type ? `The ${type.label.toLowerCase()}` : "The record") : "Your message"}>
                      {!contributing && (
                        <div className="sm:col-span-2">
                          <FieldInput f={{ name: "subject", label: "Subject", kind: "select", options: GENERAL_SUBJECTS, required: true }} value={values.subject} set={set("subject")} />
                        </div>
                      )}
                      {type?.fields.map((f) => (
                        <div key={f.name} className={cn(f.wide && "sm:col-span-2")}>
                          <FieldInput f={f} value={values[f.name]} set={set(f.name)} />
                        </div>
                      ))}
                      <div className="sm:col-span-2">
                        <Label htmlFor="f-message" required>{contributing ? type?.messageLabel ?? "About the record" : "Message"}</Label>
                        <textarea
                          id="f-message"
                          rows={7}
                          required
                          value={String(values.message ?? "")}
                          onChange={(e) => set("message")(e.target.value)}
                          placeholder={contributing ? type?.prompt ?? "What you are sharing, where it comes from and what you know about it." : "How can the editors help?"}
                          className={cn(inputCls, "resize-y")}
                        />
                      </div>
                    </Step>

                    {contributing && (
                      <Step n="03" title="Credit & consent">
                        <div className="sm:col-span-2">
                          <FieldInput f={{ name: "credit", label: "How should we credit you?", kind: "chips", options: ["By my name", "Keep me anonymous"] }} value={values.credit} set={(v) => set("credit")(Array.isArray(v) ? v.slice(-1) : v)} />
                        </div>
                        <div className="sm:col-span-2">
                          <FieldInput
                            f={{ name: "reviewConsent", label: "I understand the editors may verify this with families, palaces or documents, and edit it for publication.", kind: "check", required: true }}
                            value={values.reviewConsent}
                            set={set("reviewConsent")}
                          />
                        </div>
                      </Step>
                    )}

                    <div className="flex flex-col-reverse gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-muted-foreground">Fields marked <span className="text-gold-ink">*</span> are required.</p>
                      <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-center sm:gap-6">
                      <button type="submit" disabled={busy} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                        {busy ? (
                          <>
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="h-4 w-4 rounded-full border-2 border-royal/30 border-t-royal" />
                            Sending…
                          </>
                        ) : CAN_SEND ? (
                          <>
                            <Send size={15} aria-hidden /> {BY_WHATSAPP ? "Send on WhatsApp" : contributing ? "Send to the archive" : "Send message"}
                          </>
                        ) : (
                          <>
                            <Copy size={15} aria-hidden /> Copy my submission
                          </>
                        )}
                      </button>
                      {BY_WHATSAPP && SITE_CONTACT.email && (
                        <button type="submit" value="email" disabled={busy} className="min-h-[44px] text-sm text-foreground underline underline-offset-4 hover:text-gold-ink">
                          Send by email instead
                        </button>
                      )}
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* ── Aside ── */}
            <aside className="lg:col-span-4">
              <div className="space-y-10 lg:sticky lg:top-28">
                <Reveal>
                  <p className="label-accent">What happens next</p>
                  <ol className="relative mt-2 space-y-7 border-l border-border pl-7">
                    {[
                      ["Reviewed", `An editor reads every submission and replies ${BY_WHATSAPP ? "on WhatsApp or by email" : "by email"}.`],
                      ["Verified", "Where possible, it is checked with the families, palaces or documents concerned."],
                      ["Published", "It joins the public archive, credited as you choose."],
                    ].map(([t, d], i) => (
                      <li key={t} className="relative">
                        <span className="absolute -left-[37px] top-0 flex h-5 w-5 items-center justify-center rounded-full border border-[hsl(var(--gold))] bg-background text-[10px] font-semibold text-gold-ink">
                          {i + 1}
                        </span>
                        <p className="font-display text-lg font-semibold text-foreground">{t}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                {type && (
                  <Reveal delay={0.05} className="border border-border bg-surface p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">Tips for {type.label.toLowerCase()}</p>
                    <ul className="mt-4 space-y-3">
                      {type.tips.map((tip) => (
                        <li key={tip} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                          <Check size={15} className="mt-0.5 shrink-0 text-gold-ink" aria-hidden /> {tip}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}

                <Reveal delay={0.1}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">The archive</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">{SITE_CONTACT.address}</p>
                  {SITE_CONTACT.email && (
                    <a href={`mailto:${SITE_CONTACT.email}`} className="link-gold mt-3 text-foreground">
                      {SITE_CONTACT.email}
                    </a>
                  )}
                  {SITE_CONTACT.whatsapp && (
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-gold mt-3 text-foreground">
                      WhatsApp {SITE_CONTACT.whatsapp}
                    </a>
                  )}
                  <Link to="/contribute" className="link-gold mt-6 text-foreground">
                    Ways to contribute <ArrowRight size={13} aria-hidden />
                  </Link>
                </Reveal>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
