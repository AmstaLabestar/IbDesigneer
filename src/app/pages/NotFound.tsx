import { motion } from "motion/react";
import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-9xl font-bold bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent mb-4">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Page non trouvée
          </h2>
          <p className="text-xl text-[var(--site-text-muted)] mb-8 max-w-md mx-auto">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] rounded-full font-semibold flex items-center gap-2 shadow-lg shadow-[var(--site-primary)]/50"
              >
                <Home className="w-5 h-5" />
                Retour à l'accueil
              </motion.button>
            </Link>
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[var(--site-primary)]/20 rounded-full font-semibold flex items-center gap-2 border border-[var(--site-primary)]/30"
              >
                <ArrowLeft className="w-5 h-5" />
                Voir les projets
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Animated Background */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--site-primary)]/10 rounded-full blur-3xl -z-10"
        />
      </div>
    </div>
  );
}

