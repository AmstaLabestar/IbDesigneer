import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.error(
    "[Supabase] Configuration manquante. Creez un fichier .env a la racine avec VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY, puis relancez `npm run dev` (Vite ne relit pas le .env a chaud).",
  );
}

// Le client est cree meme sans configuration pour garder les imports
// synchrones : les appels echouent alors avec un message explicite via
// assertSupabaseConfigured() plutot que sur un crash au chargement du module.
export const supabase = createClient(
  supabaseUrl || "https://example.supabase.co",
  supabaseAnonKey || "public-anon-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  },
);

export function assertSupabaseConfigured() {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase n'est pas configure. Ajoutez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans votre fichier .env, puis relancez `npm run dev`.",
    );
  }
}
