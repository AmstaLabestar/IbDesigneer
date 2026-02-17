import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocation } from "react-router";

const WHATSAPP_URL =
  "https://wa.me/22655583867?text=Bonjour%20je%20suis%20interesse%20par%20vos%20services";

export function WhatsAppFloatingButton() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith("/dashboard");
  const shouldReduceMotion = useReducedMotion();

  if (isDashboardRoute) {
    return null;
  }

  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] right-4 z-[70] md:hidden"
      aria-label="Discuter sur WhatsApp"
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[#25D366]/45"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.22, 1], opacity: [0.45, 0, 0.45] }
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="relative flex h-14 min-h-11 w-14 min-w-11 items-center justify-center rounded-full border border-white/35 bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.55)]"
        animate={
          shouldReduceMotion ? undefined : { y: [0, -1.5, 0], scale: [1, 1.02, 1] }
        }
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <MessageCircle className="h-7 w-7" />
      </motion.span>
      <span className="pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[var(--site-bg)]/90 px-3 py-1.5 text-xs text-[var(--site-text)] opacity-0 shadow-xl backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 min-[430px]:block">
        WhatsApp
      </span>
    </motion.a>
  );
}

