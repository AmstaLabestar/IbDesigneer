import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

function isAllowedAdminEmail(email: string | null | undefined) {
  if (ADMIN_EMAILS.length === 0) {
    return false;
  }

  if (!email) {
    return false;
  }

  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

type AuthContextValue = {
  isLoading: boolean;
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    let mounted = true;

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) {
        return;
      }

      if (!error) {
        const nextSession = data.session ?? null;
        const nextUser = nextSession?.user ?? null;
        const allowed = isAllowedAdminEmail(nextUser?.email);

        if (nextSession && !allowed) {
          await supabase.auth.signOut();
          setSession(null);
          setUser(null);
          setIsAdmin(false);
        } else {
          setSession(nextSession);
          setUser(nextUser);
          setIsAdmin(allowed);
        }
      }

      setIsLoading(false);
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      const nextUser = nextSession?.user ?? null;
      const allowed = isAllowedAdminEmail(nextUser?.email);

      if (nextSession && !allowed) {
        void supabase.auth.signOut();
        setSession(null);
        setUser(null);
        setIsAdmin(false);
        setIsLoading(false);
        return;
      }

      setSession(nextSession ?? null);
      setUser(nextUser);
      setIsAdmin(allowed);
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      throw new Error(
        "Supabase n'est pas configure. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans .env.",
      );
    }

    if (ADMIN_EMAILS.length === 0) {
      throw new Error(
        "Configuration manquante: ajoutez VITE_ADMIN_EMAILS dans .env (emails admin separes par des virgules).",
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!isAllowedAdminEmail(data.user?.email)) {
      await supabase.auth.signOut();
      throw new Error(
        "Acces refuse. Cet email n'est pas autorise pour l'administration.",
      );
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) {
      return;
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isLoading,
      session,
      user,
      isAdmin,
      signIn,
      signOut,
    }),
    [isAdmin, isLoading, session, signIn, signOut, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth doit etre utilise dans AuthProvider.");
  }

  return context;
}
