import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useThemeContext } from "../context/ThemeContext";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useThemeContext();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      onClick={toggleTheme}
      aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/15 text-[var(--site-text)] transition-colors duration-200 hover:bg-[var(--site-primary)]/25 ${className ?? ""}`}
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </motion.button>
  );
}
