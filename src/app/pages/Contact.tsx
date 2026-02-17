import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, MessageSquare, User, Phone } from "lucide-react";
import { createContactMessage } from "../lib/contactMessages";
import { isSupabaseConfigured } from "../lib/supabase";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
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
        message: formData.message.trim(),
      });

      setFormData({ name: "", email: "", phone: "", message: "" });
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="relative pb-20 pt-32">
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
  );
}
