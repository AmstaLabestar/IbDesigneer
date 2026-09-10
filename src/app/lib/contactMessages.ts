import { assertSupabaseConfigured, supabase } from "./supabase";

/**
 * Table reelle : `public.messages`
 *   id, name, email, phone, service, message, read, created_at
 * `service` est NOT NULL, `email` est valide par un check regex cote base.
 */
export type ContactMessageInsert = {
  name: string;
  email: string;
  phone?: string | null;
  service?: string | null;
  message: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string;
  message: string;
  read: boolean;
  created_at: string;
};

const TABLE_NAME = "messages";
const SELECT_COLUMNS = "id,name,email,phone,service,message,read,created_at";
const DEFAULT_SERVICE = "Non precise";

export const CONTACT_SERVICES = [
  "Affiches publicitaires",
  "Affiches evenementielles",
  "Affiches hebdomadaires",
  "Identite visuelle",
  "Retouche photo",
  "Autre",
];

export async function createContactMessage(payload: ContactMessageInsert) {
  assertSupabaseConfigured();

  const { error } = await supabase.from(TABLE_NAME).insert({
    name: payload.name,
    email: payload.email,
    phone: payload.phone?.trim() || null,
    service: payload.service?.trim() || DEFAULT_SERVICE,
    message: payload.message,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function listContactMessages(limit = 50): Promise<ContactMessage[]> {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(SELECT_COLUMNS)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as ContactMessage[];
}

/** Marque un message comme lu / non lu (reserve aux admins par RLS). */
export async function setContactMessageRead(id: string, read: boolean) {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ read })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error(
      "Action impossible: ce compte n'a pas les droits admin (table public.admins).",
    );
  }
}
