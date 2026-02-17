import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { BriefcaseBusiness, Home, Mail, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type BottomNavItem = {
  path: string;
  label: string;
  icon: LucideIcon;
};

const navItems: BottomNavItem[] = [
  { path: "/", label: "Accueil", icon: Home },
  { path: "/projects", label: "Projets", icon: BriefcaseBusiness },
  { path: "/about", label: "A propos", icon: UserRound },
  { path: "/contact", label: "Contact", icon: Mail },
];

export function MobileBottomNav() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith("/dashboard");

  if (isDashboardRoute) {
    return null;
  }

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(env(safe-area-inset-bottom),0.5rem)] md:hidden"
      aria-label="Navigation mobile basse"
    >
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border border-white/10 bg-[var(--site-bg)]/70 p-1.5 shadow-[0_10px_30px_rgba(2,6,23,0.5)] backdrop-blur-xl">
        {navItems.map((item) => {
          const active = isActive(item.path);

          return (
            <Link key={item.path} to={item.path} aria-label={item.label}>
              <motion.div
                whileTap={{ scale: 0.95 }}
                className={`relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors duration-200 ${
                  active ? "text-[var(--site-text)]" : "text-[var(--site-text-muted)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-active"
                    className="absolute inset-0 rounded-xl bg-gradient-to-b from-[var(--site-primary)]/40 to-[var(--site-primary)]/15 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.24)]"
                    transition={{ type: "spring", stiffness: 460, damping: 38 }}
                  />
                )}
                <motion.span
                  animate={active ? { y: -1, scale: 1.08 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className="relative"
                >
                  <item.icon className="h-[18px] w-[18px]" />
                </motion.span>
                <span className="relative leading-none">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="mobile-bottom-indicator"
                    className="absolute -top-0.5 h-1 w-6 rounded-full bg-[var(--site-secondary)]"
                    transition={{ type: "spring", stiffness: 460, damping: 38 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

