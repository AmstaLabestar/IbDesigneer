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

/**
 * Les droits admin viennent de la base, pas d'une liste d'emails cote client :
 * la fonction `public.is_admin()` verifie que auth.uid() est present dans
 * `public.admins`. C'est la meme source de verite que les policies RLS, donc
 * l'UI ne peut plus afficher un acces que la base refusera ensuite.
 */
async function fetchIsAdmin(): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_admin");

  if (error) {
    console.warn("Verification du role admin impossible:", error.message);
    return false;
  }

  return data === true;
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
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const user = session?.user ?? null;
  const userId = user?.id ?? null;

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    let mounted = true;

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) {
        return;
      }

      if (error) {
        console.warn("Session Supabase illisible:", error.message);
      }

      setSession(data?.session ?? null);

      if (!data?.session) {
        setIsLoading(false);
      }
    });

    // Le callback reste synchrone : appeler le SDK Supabase depuis l'interieur
    // peut bloquer le client. La verification admin se fait dans l'effet suivant.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);

      if (!nextSession) {
        setIsAdmin(false);
        setIsLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !userId) {
      return;
    }

    let mounted = true;
    setIsLoading(true);

    void fetchIsAdmin().then((allowed) => {
      if (!mounted) {
        return;
      }

      setIsAdmin(allowed);
      setIsLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [userId]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      throw new Error(
        "Supabase n'est pas configure. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans .env, puis relancez `npm run dev`.",
      );
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      throw new Error(error.message);
    }

    const allowed = await fetchIsAdmin();

    if (!allowed) {
      await supabase.auth.signOut();
      throw new Error(
        "Acces refuse. Ce compte n'est pas administrateur du portfolio.",
      );
    }

    setIsAdmin(true);
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) {
      return;
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }

    setIsAdmin(false);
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
