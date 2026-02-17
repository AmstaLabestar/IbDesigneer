import { Link } from "react-router";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { BrandLogo } from "../BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="mb-4 inline-flex" aria-label="Ib Design">
              <BrandLogo className="h-16 w-auto max-w-[280px] object-contain shrink-0" />
            </Link>
            <p className="mb-4 text-[var(--site-text-muted)]">
              Designer graphique passionne, creant des visuels qui marquent les esprits.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-[var(--site-text-muted)] transition-colors hover:text-[var(--site-text)]"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-[var(--site-text-muted)] transition-colors hover:text-[var(--site-text)]"
                >
                  Projets
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[var(--site-text-muted)] transition-colors hover:text-[var(--site-text)]"
                >
                  A propos
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[var(--site-text-muted)] transition-colors hover:text-[var(--site-text)]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-xs text-[var(--site-text-muted)]/50 transition-colors hover:text-[var(--site-text)]"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Suivez-moi</h4>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--site-primary)]/20 transition-all duration-300 hover:scale-110 hover:bg-[var(--site-primary)]/40"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/ib-design-566246362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--site-primary)]/20 transition-all duration-300 hover:scale-110 hover:bg-[var(--site-primary)]/40"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--site-primary)]/20 transition-all duration-300 hover:scale-110 hover:bg-[var(--site-primary)]/40"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="mailto:ibdesign5558@gmail.com"
                aria-label="Envoyer un email"
                title="Envoyer un email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--site-primary)]/20 transition-all duration-300 hover:scale-110 hover:bg-[var(--site-primary)]/40"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Envoyer un email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--site-primary)]/20 pt-8 text-center text-[var(--site-text-muted)]">
          <p>(c) {currentYear} Ib Design. Tous droits reserves.</p>
        </div>
      </div>
    </footer>
  );
}
