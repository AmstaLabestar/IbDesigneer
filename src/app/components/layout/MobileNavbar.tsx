import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Home, UserRound, BriefcaseBusiness, Mail, X } from "lucide-react";
import { ThemeToggle } from "../ThemeToggle";
import { BrandLogo } from "../BrandLogo";
import {
  fadeBackdrop,
  menuItemSlide,
  slideInRight,
  staggerMenuItems,
} from "../../animations/mobileNavVariants";
import { useAuth } from "../../context/AuthContext";

type MobileNavLink = {
  path: string;
  label: string;
  icon: LucideIcon;
};

const navLinks: MobileNavLink[] = [
  { path: "/", label: "Accueil", icon: Home },
  { path: "/projects", label: "Projets", icon: BriefcaseBusiness },
  { path: "/about", label: "A propos", icon: UserRound },
  { path: "/contact", label: "Contact", icon: Mail },
];

export function MobileNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { isAdmin } = useAuth();

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 12);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarCompensation =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarCompensation > 0) {
      document.body.style.paddingRight = `${scrollbarCompensation}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isMenuOpen]);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 md:hidden transition-all duration-300 ${
          isScrolled ? "pt-2" : "pt-3"
        }`}
      >
        <div className="mx-3 rounded-2xl border border-white/10 bg-[var(--site-bg)]/70 px-3 backdrop-blur-xl">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isScrolled ? "py-2.5" : "py-3.5"
            }`}
          >
            <Link
              to="/"
              className="rounded-xl px-1 text-xl font-bold text-[var(--site-text)]"
              aria-label="Aller a l accueil"
            >
              <BrandLogo className="h-12 w-auto max-w-[190px] object-contain shrink-0" />
            </Link>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="relative flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/10 bg-[var(--site-primary)]/20 text-[var(--site-text)] transition-colors duration-200 active:bg-[var(--site-primary)]/35"
                aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-slide-menu"
              >
                <span className="sr-only">
                  {isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                </span>
                <div className="relative h-[18px] w-6">
                  <motion.span
                    className="absolute left-0 top-0 block h-0.5 w-6 rounded-full bg-current"
                    animate={isMenuOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.span
                    className="absolute left-0 top-[7px] block h-0.5 w-6 rounded-full bg-current"
                    animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    transition={{ duration: 0.18 }}
                  />
                  <motion.span
                    className="absolute left-0 top-[14px] block h-0.5 w-6 rounded-full bg-current"
                    animate={isMenuOpen ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        <div
          className={`pointer-events-none absolute inset-x-4 -bottom-2 h-2 rounded-b-2xl transition-opacity duration-300 ${
            isScrolled ? "opacity-100 shadow-[0_16px_24px_rgba(2,6,23,0.45)]" : "opacity-0"
          }`}
        />
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-[60] md:hidden"
            aria-modal="true"
            role="dialog"
          >
            <motion.button
              type="button"
              variants={fadeBackdrop}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/60"
              aria-label="Fermer le menu mobile"
            />

            <motion.aside
              id="mobile-slide-menu"
              variants={slideInRight}
              className="absolute right-0 top-0 flex h-full w-[min(88vw,22rem)] flex-col border-l border-[var(--site-primary)]/25 bg-[var(--site-bg)]/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] shadow-2xl backdrop-blur-2xl"
            >
              <div className="mb-7 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-1 text-lg font-semibold text-[var(--site-text)]"
                >
                  Menu
                </Link>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--site-text)]"
                  aria-label="Fermer le menu"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <motion.ul
                variants={staggerMenuItems}
                initial="closed"
                animate="open"
                exit="closed"
                className="space-y-2"
              >
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <motion.li key={link.path} variants={menuItemSlide}>
                      <motion.div whileTap={{ scale: 0.95 }}>
                        <Link
                          to={link.path}
                          onClick={() => setIsMenuOpen(false)}
                          className={`relative flex min-h-11 items-center gap-3 overflow-hidden rounded-xl px-4 py-3 transition-all duration-200 ${
                            active
                              ? "bg-[var(--site-primary)]/28 text-[var(--site-text)] shadow-[inset_0_0_0_1px_rgba(59,130,246,0.22)]"
                              : "bg-white/[0.03] text-[var(--site-text-muted)] hover:bg-[var(--site-primary)]/15"
                          }`}
                        >
                          <span
                            className={`absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-[var(--site-primary-accent)] transition-opacity duration-200 ${
                              active ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <link.icon className="h-5 w-5 shrink-0" />
                          <span className="font-medium">{link.label}</span>
                        </Link>
                      </motion.div>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div variants={menuItemSlide} className="mt-7">
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-4 py-3 font-semibold text-[var(--site-text)] shadow-lg shadow-[var(--site-secondary)]/30"
                  >
                    Demarrer un projet
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div variants={menuItemSlide} className="mt-3">
                <motion.div whileTap={{ scale: 0.95 }}>
                  <Link
                    to={isAdmin ? "/dashboard" : "/login"}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex min-h-11 items-center justify-center rounded-xl border border-[var(--site-primary)]/35 px-4 py-3 text-[var(--site-text)]"
                  >
                    {isAdmin ? "Dashboard admin" : "Connexion admin"}
                  </Link>
                </motion.div>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

