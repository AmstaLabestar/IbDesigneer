import { useState } from "react";
import { motion } from "motion/react";
import { Send, Mail, MessageSquare, User, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission (would connect to backend with Supabase)
    console.log("Form submitted:", formData);
    alert("Merci pour votre message ! Je vous répondrai dans les plus brefs délais.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-32 pb-20 relative">
      {/* Background Elements */}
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
          className="absolute top-20 right-20 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Contactez{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#B91C1C] bg-clip-text text-transparent">
              Moi
            </span>
          </h1>
          <p className="text-xl text-[#CBD5E1] max-w-2xl mx-auto">
            Une idée en tête ? Discutons de votre projet et donnons-lui vie ensemble
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Restons en contact</h2>
              <p className="text-lg text-[#CBD5E1]">
                Je suis toujours ouvert à discuter de nouveaux projets, d'idées
                créatives ou d'opportunités de collaboration.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "contact@portfolio.com",
                  href: "mailto:contact@portfolio.com",
                },
                {
                  icon: Phone,
                  label: "Téléphone",
                  value: "+33 6 12 34 56 78",
                  href: "tel:+33612345678",
                },
                {
                  icon: MessageSquare,
                  label: "WhatsApp",
                  value: "Envoyez-moi un message",
                  href: "https://wa.me/33612345678",
                },
              ].map((contact) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 hover:border-[#1E3A8A]/40 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <contact.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-[#CBD5E1]">{contact.label}</div>
                    <div className="font-semibold">{contact.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <h3 className="text-xl font-bold mb-4">Suivez-moi</h3>
              <div className="flex gap-4">
                {[
                  { name: "Instagram", url: "https://instagram.com" },
                  { name: "LinkedIn", url: "https://linkedin.com" },
                  { name: "Behance", url: "https://behance.net" },
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="px-6 py-3 bg-[#1E3A8A]/20 rounded-full border border-[#1E3A8A]/30 hover:border-[#1E3A8A]/50 transition-all duration-300"
                  >
                    {social.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-gradient-to-br from-[#1E3A8A]/10 to-[#B91C1C]/10 border border-[#1E3A8A]/20 backdrop-blur-sm space-y-6"
            >
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "name" ? "text-[#3B82F6]" : "text-[#CBD5E1]"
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
                    className={`w-full pl-12 pr-4 py-4 bg-[#0F172A]/50 border rounded-2xl focus:outline-none transition-all duration-300 ${
                      focusedField === "name"
                        ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20"
                        : "border-[#1E3A8A]/30"
                    }`}
                    placeholder="Votre nom"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "email" ? "text-[#3B82F6]" : "text-[#CBD5E1]"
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
                    className={`w-full pl-12 pr-4 py-4 bg-[#0F172A]/50 border rounded-2xl focus:outline-none transition-all duration-300 ${
                      focusedField === "email"
                        ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20"
                        : "border-[#1E3A8A]/30"
                    }`}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm mb-2">
                  Téléphone (optionnel)
                </label>
                <div className="relative">
                  <Phone
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "phone" ? "text-[#3B82F6]" : "text-[#CBD5E1]"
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
                    className={`w-full pl-12 pr-4 py-4 bg-[#0F172A]/50 border rounded-2xl focus:outline-none transition-all duration-300 ${
                      focusedField === "phone"
                        ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20"
                        : "border-[#1E3A8A]/30"
                    }`}
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm mb-2">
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
                  className={`w-full px-4 py-4 bg-[#0F172A]/50 border rounded-2xl focus:outline-none transition-all duration-300 resize-none ${
                    focusedField === "message"
                      ? "border-[#3B82F6] shadow-lg shadow-[#3B82F6]/20"
                      : "border-[#1E3A8A]/30"
                  }`}
                  placeholder="Parlez-moi de votre projet..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#B91C1C] to-[#DC2626] rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#B91C1C]/50 hover:shadow-[#B91C1C]/70 transition-shadow"
              >
                <Send className="w-5 h-5" />
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/33612345678"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/50 hover:shadow-[#25D366]/70 transition-shadow z-50 group"
      >
        <FaWhatsapp className="w-8 h-8 text-white" />
        <span className="absolute right-full mr-4 px-4 py-2 bg-[#0F172A] rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Discutons sur WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
