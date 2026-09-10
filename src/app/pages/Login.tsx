import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { Lock, LogIn, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isSupabaseConfigured } from "../lib/supabase";

type LocationState = {
  from?: string;
  reason?: "unauthorized";
};

export function Login() {
  const { isAdmin, isLoading, signIn, signOut, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redirectPath = useMemo(() => {
    const state = location.state as LocationState | null;
    if (state?.from && state.from.startsWith("/")) {
      return state.from;
    }
    return "/dashboard";
  }, [location.state]);

  const unauthorizedReason = useMemo(() => {
    const state = location.state as LocationState | null;
    return state?.reason === "unauthorized";
  }, [location.state]);

  // Le bandeau ci-dessous couvre deja le cas "connecte sans droits" ; on ne
  // duplique le message d'erreur que si la session a disparu entre-temps.
  const isSignedInWithoutRights = !isLoading && Boolean(user) && !isAdmin;

  useEffect(() => {
    if (!isLoading && user && isAdmin) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAdmin, isLoading, navigate, user]);

  useEffect(() => {
    if (unauthorizedReason && !isSignedInWithoutRights) {
      setError("Acces refuse. Ce compte n'est pas administrateur du portfolio.");
    }
  }, [isSignedInWithoutRights, unauthorizedReason]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured) {
      setError(
        "Supabase n'est pas configure. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans .env, puis relancez `npm run dev`.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await signIn(email.trim(), password);
      navigate(redirectPath, { replace: true });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Connexion impossible.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 pb-20 pt-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-12 top-10 h-72 w-72 rounded-full bg-[var(--site-primary)]/15 blur-3xl" />
        <div className="absolute -left-12 bottom-10 h-72 w-72 rounded-full bg-[var(--site-secondary)]/15 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[var(--site-primary)]/25 bg-[var(--site-bg-alt)]/70 p-8 shadow-2xl backdrop-blur-xl"
      >
        <h1 className="mb-2 text-3xl font-bold">Connexion admin</h1>
        <p className="mb-6 text-sm text-[var(--site-text-muted)]">
          Connectez-vous pour acceder directement au dashboard.
        </p>

        {!isSupabaseConfigured && (
          <p className="mb-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-sm text-amber-300">
            Supabase n'est pas configure : renseignez VITE_SUPABASE_URL et
            VITE_SUPABASE_ANON_KEY dans le fichier .env, puis relancez le serveur.
          </p>
        )}

        {isSignedInWithoutRights && (
          <div className="mb-4 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            <p>
              Vous etes connecte avec {user?.email}, mais ce compte n'a pas les
              droits admin.
            </p>
            <button
              type="button"
              onClick={() => void signOut()}
              className="mt-2 underline underline-offset-2"
            >
              Se deconnecter et changer de compte
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm">
            <span className="mb-2 block">Email</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--site-text-muted)]" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-10 py-3 outline-none transition-colors focus:border-[var(--site-primary-accent)]"
                placeholder="admin@exemple.com"
              />
            </div>
          </label>

          <label className="block text-sm">
            <span className="mb-2 block">Mot de passe</span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--site-text-muted)]" />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-10 py-3 outline-none transition-colors focus:border-[var(--site-primary-accent)]"
                placeholder="Votre mot de passe"
              />
            </div>
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            disabled={isSubmitting || isLoading}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] px-4 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogIn className="h-4 w-4" />
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </motion.button>
        </form>

        <p className="mt-5 text-center text-sm text-[var(--site-text-muted)]">
          Retour au site:{" "}
          <Link to="/" className="text-[var(--site-primary-accent)] hover:underline">
            Accueil
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
