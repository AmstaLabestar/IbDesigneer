import { useMemo } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  MessageCircle,
  Instagram,
  Linkedin,
  PenTool,
  BriefcaseBusiness,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  buttonPressVariant,
  fadeUpVariant,
  hoverSocialVariant,
  staggerChildren,
} from "../../animations/desktopFooterVariants";

type FooterLink = {
  label: string;
  to: string;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const WHATSAPP_CTA =
  "https://wa.me/22655583867?text=Bonjour%20je%20souhaite%20discuter%20d%27un%20projet";

export function DesktopFooter() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const quickColumns = useMemo<FooterColumn[]>(
    () => [
      {
        title: "Projets",
        links: [
          { label: "Realisations", to: "/projects" },
          { label: "Etudes de cas", to: "/projects" },
          { label: "Nouveautes", to: "/projects" },
        ],
      },
      {
        title: "Services",
        links: [
          { label: "Identite visuelle", to: "/contact" },
          { label: "Direction artistique", to: "/contact" },
          { label: "Retouche photo", to: "/contact" },
        ],
      },
      {
        title: "A propos",
        links: [
          { label: "Profil", to: "/about" },
          { label: "Process", to: "/about" },
          { label: "Expertise", to: "/about" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Demander un devis", to: "/contact" },
          { label: "Par email", to: "/contact" },
          { label: "Disponibilite", to: "/contact" },
        ],
      },
    ],
    [],
  );

  const socialLinks = useMemo<SocialLink[]>(
    () => [
      { label: "Instagram", href: "https://instagram.com", icon: Instagram },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ib-design-566246362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        icon: Linkedin,
      },
      { label: "Behance", href: "https://behance.net", icon: PenTool },
      { label: "WhatsApp", href: WHATSAPP_CTA, icon: MessageCircle },
    ],
    [],
  );

  return (
    <footer className="relative mt-20 hidden lg:block">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--site-primary)]/80 to-[var(--site-secondary)]/70" />
      <div className="border-t border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] text-[var(--site-text)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-8 py-12 xl:px-12">
          <motion.section
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-xl border border-[var(--site-primary)]/20 bg-gradient-to-br from-[var(--site-primary)]/12 to-[var(--site-secondary)]/10 p-7 shadow-[0_16px_34px_rgba(2,6,23,0.45)] backdrop-blur-lg"
          >
            <div className="flex items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Travaillons ensemble</h3>
                <p className="mt-2 max-w-2xl text-sm text-[var(--site-text-muted)]">
                  Je concois des visuels qui renforcent votre image de marque et
                  transforment vos objectifs business en resultats mesurables.
                </p>
              </div>

              <div className="flex min-w-[380px] items-center justify-end gap-3">
                <motion.div
                  variants={buttonPressVariant}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Link
                    to="/contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-primary)] to-[#2563EB] px-5 py-3 font-semibold text-[var(--site-text)] shadow-lg shadow-[var(--site-primary)]/25"
                    aria-label="Demander un devis"
                    tabIndex={0}
                  >
                    Demander un devis
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.a
                  href={WHATSAPP_CTA}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={buttonPressVariant}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-xl border border-[#25D366]/40 bg-[#25D366]/15 px-5 py-3 font-semibold text-[var(--site-text)]"
                  aria-label="Discuter sur WhatsApp"
                  tabIndex={0}
                >
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 bg-[#25D366]/20"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: [0.2, 0.35, 0.2], scale: [1, 1.01, 1] }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="relative inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </span>
                </motion.a>
              </div>
            </div>
          </motion.section>

          <motion.section
            variants={staggerChildren}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid grid-cols-5 gap-8"
          >
            <motion.div
              variants={fadeUpVariant}
              className="col-span-1 rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/70 p-5"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] text-[var(--site-text)]">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm text-[var(--site-text-muted)]">
                Ib Design premium, pense pour les marques ambitieuses.
              </p>
            </motion.div>

            <motion.div variants={staggerChildren} className="col-span-4 grid grid-cols-4 gap-6">
              {quickColumns.map((column) => (
                <motion.div key={column.title} variants={fadeUpVariant}>
                  <h4 className="text-sm font-semibold">{column.title}</h4>
                  <ul className="mt-3 space-y-2">
                    {column.links.map((link) => (
                      <li key={`${column.title}-${link.to}-${link.label}`}>
                        <motion.div whileHover={{ x: 2, scale: 1.01 }} transition={{ duration: 0.2 }}>
                          <Link
                            to={link.to}
                            className="inline-flex min-h-11 items-center text-sm text-[var(--site-text-muted)] underline-offset-4 hover:text-[var(--site-text)] hover:underline"
                            tabIndex={0}
                          >
                            {link.label}
                          </Link>
                        </motion.div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          <motion.section
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 flex items-center justify-between rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/65 px-6 py-4 backdrop-blur-lg"
          >
            <p className="text-sm text-[var(--site-text-muted)]">Reseaux sociaux</p>

            <motion.div variants={staggerChildren} initial="hidden" animate="show" className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={hoverSocialVariant}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/15 text-[var(--site-text-muted)] transition-colors duration-200 hover:text-[var(--site-primary-accent)]"
                  aria-label={social.label}
                  tabIndex={0}
                >
                  <social.icon className="h-5 w-5" />
                  <span className="pointer-events-none absolute -top-9 rounded-md border border-[var(--site-primary)]/25 bg-[var(--site-bg)]/95 px-2 py-1 text-[10px] text-[var(--site-text)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                    {social.label}
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </motion.section>

          <div className="mt-8 border-t border-[var(--site-primary)]/20 pt-5 text-xs text-[#94A3B8]/80">
            <div className="flex items-center justify-between">
              <p>(c) {currentYear} Ib Design. Tous droits reserves.</p>
              <div className="flex items-center gap-4">
                <Link to="/mentions-legales" className="hover:text-[var(--site-text)]">
                  Mentions legales
                </Link>
                <Link
                  to="/politique-confidentialite"
                  className="hover:text-[var(--site-text)]"
                >
                  Politique de confidentialite
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

