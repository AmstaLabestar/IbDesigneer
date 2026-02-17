import { assertSupabaseConfigured, supabase } from "./supabase";

export type ContactMessageInsert = {
  name: string;
  email: string;
  phone?: string | null;
  message: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
};

const TABLE_NAME = "contact_messages";

export async function createContactMessage(payload: ContactMessageInsert) {
  assertSupabaseConfigured();

  const { error } = await supabase.from(TABLE_NAME).insert({
    name: payload.name,
    email: payload.email,
    phone: payload.phone ?? null,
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
    .select("id,name,email,phone,message,created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as ContactMessage[];
}
