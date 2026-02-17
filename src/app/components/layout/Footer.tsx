import { Link } from "react-router";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0F1E] border-t border-[#1E3A8A]/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#B91C1C] bg-clip-text text-transparent mb-4">
              Portfolio
            </h3>
            <p className="text-[#CBD5E1] mb-4">
              Designer graphique passionné créant des visuels qui marquent les esprits.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-[#CBD5E1] hover:text-[#F1F5F9] transition-colors"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-[#CBD5E1] hover:text-[#F1F5F9] transition-colors"
                >
                  Projets
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#CBD5E1] hover:text-[#F1F5F9] transition-colors"
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#CBD5E1] hover:text-[#F1F5F9] transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-[#CBD5E1]/50 hover:text-[#F1F5F9] transition-colors text-xs"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-semibold mb-4">Suivez-moi</h4>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 hover:bg-[#1E3A8A]/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 hover:bg-[#1E3A8A]/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 hover:bg-[#1E3A8A]/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="w-10 h-10 rounded-full bg-[#1E3A8A]/20 hover:bg-[#1E3A8A]/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#1E3A8A]/20 text-center text-[#CBD5E1]">
          <p>© {currentYear} Portfolio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}