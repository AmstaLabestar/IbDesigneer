import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, MessageSquare, User, Phone, Briefcase } from "lucide-react";
import { CONTACT_SERVICES, createContactMessage } from "../lib/contactMessages";
import { isSupabaseConfigured } from "../lib/supabase";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  service: CONTACT_SERVICES[0],
  message: "",
};

export function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setIsSubmitting(true);

    try {
      await createContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || null,
        service: formData.service,
        message: formData.message.trim(),
      });

      setFormData(EMPTY_FORM);
      setSubmitSuccess(
        "Merci pour votre message. Je vous repondrai dans les plus brefs delais.",
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue lors de l'envoi du message.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="relative pb-20 pt-24 min-[390px]:pt-28 md:pt-32">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-20 top-20 h-96 w-96 rounded-full bg-[var(--site-primary)]/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-3.5 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-sm md:hidden min-[390px]:max-w-md">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3.5 rounded-2xl border border-[var(--site-primary)]/25 bg-gradient-to-br from-[var(--site-primary)]/18 via-[var(--site-bg-alt)] to-[var(--site-secondary)]/12 p-3.5 shadow-[0_16px_36px_rgba(2,6,23,0.35)] min-[360px]:mb-4 min-[360px]:p-4 min-[390px]:mb-5 min-[390px]:rounded-3xl min-[390px]:p-5"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--site-text-muted)]">
              Contact direct
            </p>
            <h1 className="mt-2 text-[1.8rem] font-bold leading-[1.12] min-[360px]:text-2xl min-[390px]:text-3xl">
              Contactez{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Moi
              </span>
            </h1>
            <p className="mt-2 text-[12px] text-[var(--site-text-muted)] min-[360px]:text-[13px] min-[390px]:text-sm">
              Un message rapide et je vous reponds avec une proposition claire.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mb-3.5 space-y-2 min-[360px]:mb-4 min-[360px]:space-y-2.5 min-[390px]:mb-5 min-[390px]:space-y-3"
          >
            {[
              {
                icon: Mail,
                label: "Email",
                value: "ibdesign5558@gmail.com",
                href: "mailto:ibdesign5558@gmail.com",
              },
              {
                icon: Phone,
                label: "Telephone",
                value: "+22655583867",
                href: "tel:+22655583867",
              },
              {
                icon: MessageSquare,
                label: "WhatsApp",
                value: "Envoyer un message",
                href: "https://wa.me/22655583867",
              },
            ].map((contact) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                whileTap={{ scale: 0.98 }}
                className="flex min-h-11 items-center gap-2 rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-2 min-[360px]:min-h-12 min-[360px]:gap-2.5 min-[360px]:px-3.5 min-[360px]:py-2.5 min-[390px]:min-h-14 min-[390px]:gap-3 min-[390px]:px-4 min-[390px]:py-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] min-[360px]:h-9 min-[360px]:w-9 min-[390px]:h-10 min-[390px]:w-10">
                  <contact.icon className="h-3.5 w-3.5 min-[360px]:h-4 min-[360px]:w-4 min-[390px]:h-5 min-[390px]:w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] text-[var(--site-text-muted)] min-[360px]:text-[11px] min-[390px]:text-xs">{contact.label}</p>
                  <p className="truncate text-[13px] font-semibold min-[390px]:text-sm">{contact.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mb-3.5 min-[360px]:mb-4 min-[390px]:mb-5"
          >
            <p className="mb-2 text-[13px] font-semibold min-[390px]:text-sm">Reseaux</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1 min-[390px]:gap-2">
              {[
                { name: "Instagram", url: "https://instagram.com" },
                {
                  name: "LinkedIn",
                  url: "https://www.linkedin.com/in/ib-design-566246362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
                },
                { name: "Behance", url: "https://behance.net" },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.96 }}
                  className="whitespace-nowrap rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/15 px-3 py-1.5 text-[11px] min-[360px]:px-3.5 min-[360px]:py-2 min-[360px]:text-xs min-[390px]:px-4 min-[390px]:text-sm"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </motion.section>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            onSubmit={handleSubmit}
            className="space-y-3.5 rounded-2xl border border-[var(--site-primary)]/20 bg-gradient-to-br from-[var(--site-primary)]/12 to-[var(--site-secondary)]/10 p-3.5 backdrop-blur-sm min-[360px]:space-y-4 min-[360px]:p-4 min-[390px]:rounded-3xl min-[390px]:p-5"
          >
            <div>
              <label htmlFor="mobile-name" className="mb-1.5 block text-[13px] min-[390px]:mb-2 min-[390px]:text-sm">
                Nom complet
              </label>
              <div className="relative">
                <User
                  className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                    focusedField === "mobile-name"
                      ? "text-[var(--site-primary-accent)]"
                      : "text-[var(--site-text-muted)]"
                  }`}
                />
                <input
                  type="text"
                  id="mobile-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("mobile-name")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`min-h-10 w-full rounded-xl border bg-[var(--site-bg)]/65 py-2.5 pl-9 pr-3 text-[13px] transition-all duration-300 focus:outline-none min-[360px]:min-h-11 min-[360px]:py-3 min-[360px]:pl-10 min-[360px]:text-sm ${
                    focusedField === "mobile-name"
                      ? "border-[var(--site-primary-accent)]"
                      : "border-[var(--site-primary)]/30"
                  }`}
                  placeholder="Votre nom"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mobile-email" className="mb-1.5 block text-[13px] min-[390px]:mb-2 min-[390px]:text-sm">
                Email
              </label>
              <div className="relative">
                <Mail
                  className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                    focusedField === "mobile-email"
                      ? "text-[var(--site-primary-accent)]"
                      : "text-[var(--site-text-muted)]"
                  }`}
                />
                <input
                  type="email"
                  id="mobile-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("mobile-email")}
                  onBlur={() => setFocusedField(null)}
                  required
                  className={`min-h-10 w-full rounded-xl border bg-[var(--site-bg)]/65 py-2.5 pl-9 pr-3 text-[13px] transition-all duration-300 focus:outline-none min-[360px]:min-h-11 min-[360px]:py-3 min-[360px]:pl-10 min-[360px]:text-sm ${
                    focusedField === "mobile-email"
                      ? "border-[var(--site-primary-accent)]"
                      : "border-[var(--site-primary)]/30"
                  }`}
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mobile-phone" className="mb-1.5 block text-[13px] min-[390px]:mb-2 min-[390px]:text-sm">
                Telephone (optionnel)
              </label>
              <div className="relative">
                <Phone
                  className={`absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                    focusedField === "mobile-phone"
                      ? "text-[var(--site-primary-accent)]"
                      : "text-[var(--site-text-muted)]"
                  }`}
                />
                <input
                  type="tel"
                  id="mobile-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("mobile-phone")}
                  onBlur={() => setFocusedField(null)}
                  className={`min-h-10 w-full rounded-xl border bg-[var(--site-bg)]/65 py-2.5 pl-9 pr-3 text-[13px] transition-all duration-300 focus:outline-none min-[360px]:min-h-11 min-[360px]:py-3 min-[360px]:pl-10 min-[360px]:text-sm ${
                    focusedField === "mobile-phone"
                      ? "border-[var(--site-primary-accent)]"
                      : "border-[var(--site-primary)]/30"
                  }`}
                  placeholder="+22655583867"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mobile-service" className="mb-1.5 block text-[13px] min-[390px]:mb-2 min-[390px]:text-sm">
                Service souhaite
              </label>
              <div className="relative">
                <Briefcase
                  className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                    focusedField === "mobile-service"
                      ? "text-[var(--site-primary-accent)]"
                      : "text-[var(--site-text-muted)]"
                  }`}
                />
                <select
                  id="mobile-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("mobile-service")}
                  onBlur={() => setFocusedField(null)}
                  className={`min-h-10 w-full appearance-none rounded-xl border bg-[var(--site-bg)]/65 py-2.5 pl-9 pr-3 text-[13px] transition-all duration-300 focus:outline-none min-[360px]:min-h-11 min-[360px]:py-3 min-[360px]:pl-10 min-[360px]:text-sm ${
                    focusedField === "mobile-service"
                      ? "border-[var(--site-primary-accent)]"
                      : "border-[var(--site-primary)]/30"
                  }`}
                >
                  {CONTACT_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="mobile-message" className="mb-1.5 block text-[13px] min-[390px]:mb-2 min-[390px]:text-sm">
                Message
              </label>
              <textarea
                id="mobile-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("mobile-message")}
                onBlur={() => setFocusedField(null)}
                required
                rows={4}
                className={`w-full resize-none rounded-xl border bg-[var(--site-bg)]/65 px-3 py-2.5 text-[13px] transition-all duration-300 focus:outline-none min-[360px]:py-3 min-[360px]:text-sm ${
                  focusedField === "mobile-message"
                    ? "border-[var(--site-primary-accent)]"
                    : "border-[var(--site-primary)]/30"
                }`}
                placeholder="Parlez-moi de votre projet..."
              />
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-3.5 py-2.5 text-[13px] font-semibold shadow-lg shadow-[var(--site-secondary)]/35 disabled:cursor-not-allowed disabled:opacity-70 min-[360px]:min-h-11 min-[360px]:px-4 min-[360px]:py-3 min-[360px]:text-sm"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
            </motion.button>

            {!isSupabaseConfigured && (
              <p className="text-xs text-[var(--site-text-muted)]">
                Activez Supabase avec `VITE_SUPABASE_URL` et
                `VITE_SUPABASE_ANON_KEY` dans `.env`.
              </p>
            )}

            {submitError && <p className="text-sm text-red-400">{submitError}</p>}
            {submitSuccess && (
              <p className="text-sm text-emerald-400">{submitSuccess}</p>
            )}
          </motion.form>
        </div>

        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <h1 className="mb-6 text-5xl font-bold md:text-6xl">
              Contactez{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Moi
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-[var(--site-text-muted)]">
              Une idee en tete ? Discutons de votre projet et donnons-lui vie ensemble.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Restons en contact</h2>
                <p className="text-lg text-[var(--site-text-muted)]">
                  Je suis toujours ouvert a discuter de nouveaux projets, d'idees
                  creatives ou d'opportunites de collaboration.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: "ibdesign5558@gmail.com",
                    href: "mailto:ibdesign5558@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "Telephone",
                    value: "+22655583867",
                    href: "tel:+22655583867",
                  },
                  {
                    icon: MessageSquare,
                    label: "WhatsApp",
                    value: "Envoyez-moi un message",
                    href: "https://wa.me/22655583867",
                  },
                ].map((contact) => (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    whileHover={{ x: 10 }}
                    className="group flex items-center gap-4 rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-primary)]/10 p-4 transition-all duration-300 hover:border-[var(--site-primary)]/40"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] transition-transform group-hover:scale-110">
                      <contact.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm text-[var(--site-text-muted)]">{contact.label}</div>
                      <div className="font-semibold">{contact.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="pt-6">
                <h3 className="mb-4 text-xl font-bold">Suivez-moi</h3>
                <div className="flex gap-4">
                  {[
                    { name: "Instagram", url: "https://instagram.com" },
                    {
                      name: "LinkedIn",
                      url: "https://www.linkedin.com/in/ib-design-566246362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
                    },
                    { name: "Behance", url: "https://behance.net" },
                  ].map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="rounded-full border border-[var(--site-primary)]/30 bg-[var(--site-primary)]/20 px-6 py-3 transition-all duration-300 hover:border-[var(--site-primary)]/50"
                    >
                      {social.name}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-3xl border border-[var(--site-primary)]/20 bg-gradient-to-br from-[var(--site-primary)]/10 to-[var(--site-secondary)]/10 p-8 backdrop-blur-sm"
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm">
                    Nom complet
                  </label>
                  <div className="relative">
                    <User
                      className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${
                        focusedField === "name"
                          ? "text-[var(--site-primary-accent)]"
                          : "text-[var(--site-text-muted)]"
                      }`}
                    />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full rounded-2xl border bg-[var(--site-bg)]/50 py-4 pl-12 pr-4 transition-all duration-300 focus:outline-none ${
                        focusedField === "name"
                          ? "border-[var(--site-primary-accent)] shadow-lg shadow-[var(--site-primary-accent)]/20"
                          : "border-[var(--site-primary)]/30"
                      }`}
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm">
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${
                        focusedField === "email"
                          ? "text-[var(--site-primary-accent)]"
                          : "text-[var(--site-text-muted)]"
                      }`}
                    />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full rounded-2xl border bg-[var(--site-bg)]/50 py-4 pl-12 pr-4 transition-all duration-300 focus:outline-none ${
                        focusedField === "email"
                          ? "border-[var(--site-primary-accent)] shadow-lg shadow-[var(--site-primary-accent)]/20"
                          : "border-[var(--site-primary)]/30"
                      }`}
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm">
                    Telephone (optionnel)
                  </label>
                  <div className="relative">
                    <Phone
                      className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${
                        focusedField === "phone"
                          ? "text-[var(--site-primary-accent)]"
                          : "text-[var(--site-text-muted)]"
                      }`}
                    />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full rounded-2xl border bg-[var(--site-bg)]/50 py-4 pl-12 pr-4 transition-all duration-300 focus:outline-none ${
                        focusedField === "phone"
                          ? "border-[var(--site-primary-accent)] shadow-lg shadow-[var(--site-primary-accent)]/20"
                          : "border-[var(--site-primary)]/30"
                      }`}
                      placeholder="+22655583867"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="mb-2 block text-sm">
                    Service souhaite
                  </label>
                  <div className="relative">
                    <Briefcase
                      className={`pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${
                        focusedField === "service"
                          ? "text-[var(--site-primary-accent)]"
                          : "text-[var(--site-text-muted)]"
                      }`}
                    />
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("service")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full appearance-none rounded-2xl border bg-[var(--site-bg)]/50 py-4 pl-12 pr-4 transition-all duration-300 focus:outline-none ${
                        focusedField === "service"
                          ? "border-[var(--site-primary-accent)] shadow-lg shadow-[var(--site-primary-accent)]/20"
                          : "border-[var(--site-primary)]/30"
                      }`}
                    >
                      {CONTACT_SERVICES.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={6}
                    className={`w-full resize-none rounded-2xl border bg-[var(--site-bg)]/50 px-4 py-4 transition-all duration-300 focus:outline-none ${
                      focusedField === "message"
                        ? "border-[var(--site-primary-accent)] shadow-lg shadow-[var(--site-primary-accent)]/20"
                        : "border-[var(--site-primary)]/30"
                    }`}
                    placeholder="Parlez-moi de votre projet..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] py-4 font-semibold shadow-lg shadow-[var(--site-secondary)]/50 transition-shadow hover:shadow-[var(--site-secondary)]/70 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-5 w-5" />
                  {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                </motion.button>

                {!isSupabaseConfigured && (
                  <p className="text-sm text-[var(--site-text-muted)]">
                    Activez Supabase avec `VITE_SUPABASE_URL` et
                    `VITE_SUPABASE_ANON_KEY` dans `.env`.
                  </p>
                )}

                {submitError && <p className="text-sm text-red-400">{submitError}</p>}
                {submitSuccess && (
                  <p className="text-sm text-emerald-400">{submitSuccess}</p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
