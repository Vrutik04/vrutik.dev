import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { CONTACT_INFO, SOCIALS } from "../../data";
import { SectionLabel, showToast } from "@/shared/components";
import { PAGE_SHELL, fadeUp } from "@/shared/constants";

/** Floating-label form field — input or textarea */
function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  textarea,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  required?: boolean;
}) {
  const baseStyles =
    "peer w-full rounded-2xl border border-border/80 bg-surface/90 px-4 pb-3 pt-6 text-sm text-ink outline-none transition-all duration-300 placeholder-transparent focus:border-primary/60 focus:bg-card focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_10%,transparent)] hover:border-primary/30";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          placeholder={label}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseStyles} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={label}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          className={baseStyles}
        />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.16em] peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  );
}

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSent, setIsSent] = useState(false);

  const setField = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast("Please complete the form", "Name, email and message are required.", "info");
      return;
    }

    // 1. Trigger toast notification
    showToast(
      "Your response submitted successfully!",
      "Vrutik Vasoya will contact you soon.",
      "success",
    );

    // 2. Prepare mailto URL to vasoyavrutik84@gmail.com
    const recipient = "vasoyavrutik84@gmail.com";
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`,
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    // 3. Mark sent and clear form
    setIsSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="contact" className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--primary)_16%,transparent)_0%,transparent_70%)] blur-3xl" />

      <div className={PAGE_SHELL}>
        <motion.div {...fadeUp} className="mb-10 text-center sm:mb-14">
          <div className="flex justify-center">
            <SectionLabel>Contact</SectionLabel>
          </div>
          <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink sm:text-4xl lg:text-5xl xl:text-6xl">
            Let's{" "}
            <em className="italic bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
              connect
            </em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base font-medium">
            Get in touch for collaborations, product engineering, or to discuss software
            architecture.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          {/* Contact info column */}
          <motion.div {...fadeUp} className="space-y-4">
            {CONTACT_INFO.map((item) => {
              const cardContent = (
                <div className="lift group flex items-start gap-4 rounded-3xl border border-border/80 bg-card p-5 sm:p-6 shadow-md transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-base font-semibold text-ink sm:text-lg">{item.label}</div>
                    <div className="mt-1 break-words text-sm text-muted-foreground transition-colors duration-300 group-hover:text-primary font-medium">
                      {item.value}
                    </div>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {cardContent}
                </a>
              ) : (
                <div key={item.label}>{cardContent}</div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="group grid h-12 w-12 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary hover:text-primary-foreground shadow-sm"
                >
                  <social.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            {...fadeUp}
            onSubmit={handleSubmit}
            className="glass-card space-y-4 rounded-3xl p-6 sm:p-8 border border-primary/20 shadow-xl backdrop-blur-xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Your name"
                name="name"
                value={form.name}
                required
                onChange={setField("name")}
              />
              <FormField
                label="Your email"
                name="email"
                type="email"
                value={form.email}
                required
                onChange={setField("email")}
              />
            </div>
            <FormField
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={setField("subject")}
            />
            <FormField
              label="Your message"
              name="message"
              value={form.message}
              required
              textarea
              onChange={setField("message")}
            />
            <button
              type="submit"
              className="magnet-btn group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all duration-300 hover:shadow-primary/30 hover:scale-[1.02] active:scale-95 sm:w-auto"
            >
              {isSent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Response Sent!</span>
                </>
              ) : (
                <>
                  <span>Send message</span>
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export { ContactSection as Contact };
