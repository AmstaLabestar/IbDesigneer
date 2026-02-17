import { useCallback, useMemo, useState } from "react";
import type { ComponentType } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  ArrowRight,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  Music2,
} from "lucide-react";
import {
  accordionVariant,
  buttonPressVariant,
  fadeUpVariant,
  staggerChildrenVariant,
} from "../../animations/mobileFooterVariants";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterSection = {
  id: string;
  title: string;
  items: FooterLink[];
};

type SocialLink = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

const WHATSAPP_CTA =
  "https://wa.me/22655583867?text=Bonjour%20je%20souhaite%20discuter%20d%27un%20projet";

export function MobileFooter() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith("/dashboard");
  const [openSection, setOpenSection] = useState<string>("projects");
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const footerSections = useMemo<FooterSection[]>(
    () => [
      {
        id: "projects",
        title: "Projets",
        items: [
          { label: "Voir mes realisations", href: "/projects" },
          { label: "Etudes de cas", href: "/projects" },
          { label: "Demande sur mesure", href: "/contact" },
        ],
      },
      {
        id: "services",
        title: "Services",
        items: [
          { label: "Identite visuelle", href: "/contact" },
          { label: "Retouche photo", href: "/contact" },
          { label: "Supports publicitaires", href: "/contact" },
        ],
      },
      {
        id: "about",
        title: "A propos",
        items: [
          { label: "Mon parcours", href: "/about" },
          { label: "Process de travail", href: "/about" },
          { label: "Valeurs", href: "/about" },
        ],
      },
      {
        id: "contact",
        title: "Contact",
        items: [
          { label: "Demander un devis", href: "/contact" },
          { label: "WhatsApp direct", href: WHATSAPP_CTA, external: true },
          { label: "Par email", href: "mailto:ibdesign5558@gmail.com", external: true },
        ],
      },
    ],
    [],
  );

  const socialLinks = useMemo<SocialLink[]>(
    () => [
      { label: "Instagram", href: "https://instagram.com", icon: Instagram },
      { label: "Facebook", href: "https://facebook.com", icon: Facebook },
      { label: "TikTok", href: "https://tiktok.com", icon: Music2 },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ib-design-566246362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
        icon: Linkedin,
      },
    ],
    [],
  );

  const toggleSection = useCallback((sectionId: string) => {
    setOpenSection((prev) => (prev === sectionId ? "" : sectionId));
  }, []);

  if (isDashboardRoute) {
    return null;
  }

  return (
    <footer className="relative mt-16 border-t border-white/10 bg-[var(--site-bg)]/80 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-8 backdrop-blur-xl md:hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--site-primary)]/75 to-[var(--site-secondary)]/75" />

      <div className="mx-auto w-full max-w-md space-y-6 px-4">
        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-xl border border-white/10 bg-gradient-to-br from-[var(--site-primary)]/18 to-[var(--site-secondary)]/10 p-5 shadow-[0_10px_28px_rgba(2,6,23,0.45)]"
        >
          <h3 className="text-lg font-semibold text-[var(--site-text)]">Travaillons ensemble</h3>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Un design clair, rapide et orienté conversion pour vos objectifs B2B.
          </p>

          <div className="mt-4 space-y-3">
            <motion.div
              variants={buttonPressVariant}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
            >
              <Link
                to="/contact"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] px-4 py-3 font-semibold text-[var(--site-text)] shadow-lg shadow-[var(--site-primary)]/30"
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
              className="relative flex min-h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#25D366]/35 bg-[#25D366]/18 px-4 py-3 font-semibold text-[var(--site-text)]"
            >
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-[#25D366]/20"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [0.25, 0.4, 0.25], scale: [1, 1.01, 1] }
                }
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="relative inline-flex items-center gap-2">
                <MessageCircle className="h-[18px] w-[18px]" />
                WhatsApp
              </span>
            </motion.a>
          </div>
        </motion.section>

        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          <h4 className="px-2 pb-2 text-sm font-medium text-[#94A3B8]">Liens rapides</h4>
          <div className="space-y-2">
            {footerSections.map((section) => {
              const isOpen = openSection === section.id;

              return (
                <div key={section.id} className="rounded-xl border border-white/10 bg-[var(--site-bg)]/65">
                  <motion.button
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    variants={buttonPressVariant}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                    className="flex min-h-11 w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[var(--site-text)]"
                    aria-expanded={isOpen}
                    aria-controls={`footer-accordion-${section.id}`}
                  >
                    {section.title}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22 }}
                      className="text-[#94A3B8]"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`footer-accordion-${section.id}`}
                        variants={accordionVariant}
                        initial="collapsed"
                        animate="expanded"
                        exit="collapsed"
                        className="overflow-hidden"
                      >
                        <motion.ul
                          variants={staggerChildrenVariant}
                          initial="hidden"
                          animate="show"
                          exit="hidden"
                          className="space-y-1 px-4 pb-3"
                        >
                          {section.items.map((item) => (
                            <motion.li key={`${section.id}-${item.label}`} variants={fadeUpVariant}>
                              {item.external ? (
                                <a
                                  href={item.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-h-11 items-center rounded-lg px-3 text-sm text-[#94A3B8] transition-colors duration-200 hover:bg-[var(--site-primary)]/12 hover:text-[var(--site-text)]"
                                >
                                  {item.label}
                                </a>
                              ) : (
                                <Link
                                  to={item.href}
                                  className="flex min-h-11 items-center rounded-lg px-3 text-sm text-[#94A3B8] transition-colors duration-200 hover:bg-[var(--site-primary)]/12 hover:text-[var(--site-text)]"
                                >
                                  {item.label}
                                </Link>
                              )}
                            </motion.li>
                          ))}
                        </motion.ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
        >
          <h4 className="mb-3 text-sm font-medium text-[#94A3B8]">Reseaux sociaux</h4>
          <div className="grid grid-cols-4 gap-2">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={buttonPressVariant}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="group relative flex min-h-11 items-center justify-center rounded-xl border border-white/10 bg-[var(--site-bg)]/80 text-[#94A3B8] transition-colors duration-200 hover:text-[var(--site-primary-accent)]"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
                <span className="pointer-events-none absolute -top-8 rounded-md border border-white/10 bg-[var(--site-bg)]/90 px-2 py-1 text-[10px] text-[var(--site-text)] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.section>

        <div className="border-t border-white/10 pt-4 text-center text-xs text-[#94A3B8]/80">
          <p>© {currentYear} Ib Design. Tous droits reserves.</p>
          <div className="mt-2 flex items-center justify-center gap-4">
            <a href="/mentions-legales" className="transition-colors hover:text-[var(--site-text)]">
              Mentions legales
            </a>
            <a
              href="/politique-confidentialite"
              className="transition-colors hover:text-[var(--site-text)]"
            >
              Politique de confidentialite
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

