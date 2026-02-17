import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { ThemeToggle } from "../ThemeToggle";
import { BrandLogo } from "../BrandLogo";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { path: "/", label: "Accueil" },
  { path: "/projects", label: "Projets" },
  { path: "/about", label: "A propos" },
  { path: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }

    return location.pathname.startsWith(path);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed left-0 right-0 top-0 z-50 hidden transition-all duration-300 md:block ${
        isScrolled
          ? "bg-[var(--site-bg)]/80 backdrop-blur-lg shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center group" aria-label="Ib Design">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center"
            >
              <BrandLogo className="h-14 w-auto max-w-[250px] object-contain shrink-0" />
            </motion.div>
          </Link>

          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="relative group">
                <span
                  className={`transition-colors duration-300 ${
                    isActive(link.path)
                      ? "text-[var(--site-text)]"
                      : "text-[var(--site-text-muted)] hover:text-[var(--site-text)]"
                  }`}
                >
                  {link.label}
                </span>
                {isActive(link.path) && (
                  <motion.div
                    layoutId="desktopActiveNav"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-secondary)]"
                  />
                )}
                {!isActive(link.path) && (
                  <div className="absolute -bottom-2 left-0 right-0 h-0.5 scale-x-0 bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-secondary)] transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            ))}

            <Link
              to="/contact"
              className="relative overflow-hidden rounded-full bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-6 py-2 group"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10"
              >
                Travaillons ensemble
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--site-secondary-accent)] to-[var(--site-secondary)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>

            <Link
              to={isAdmin ? "/dashboard" : "/login"}
              className="rounded-full border border-[var(--site-primary)]/35 px-5 py-2 text-[var(--site-text-muted)] transition-colors duration-300 hover:border-[var(--site-primary-accent)] hover:text-[var(--site-text)]"
            >
              {isAdmin ? "Dashboard" : "Connexion"}
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

