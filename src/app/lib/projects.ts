import { assertSupabaseConfigured, supabase } from "./supabase";

/**
 * Schema reel de la table `public.projects` :
 *   id, title, category, summary, image_url, image_path, featured,
 *   created_at, updated_at
 * `summary` est NOT NULL avec un check `char_length(btrim(summary)) > 0`.
 * On l'expose cote application sous le nom `description`.
 */
export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  image_url: string;
  image_path: string | null;
  featured: boolean;
  created_at: string;
};

export type CreateProjectPayload = {
  title?: string;
  category: string;
  description?: string;
  featured?: boolean;
  imageFile: File;
};

export type UpdateProjectPayload = {
  id: string;
  title?: string;
  category: string;
  description?: string;
  featured?: boolean;
  imageFile?: File | null;
  currentImagePath: string | null;
  currentImageUrl: string;
};

type ProjectRow = {
  id: string;
  title: string;
  category: string;
  summary: string | null;
  image_url: string;
  image_path: string | null;
  featured: boolean | null;
  created_at: string;
};

const TABLE_NAME = "projects";
const STORAGE_BUCKET = "portfolio-assets";
const SELECT_COLUMNS =
  "id,title,category,summary,image_url,image_path,featured,created_at";

/** Limites imposees par le bucket `portfolio-assets` cote Supabase. */
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg+xml",
];

/** Verifie un fichier avant upload. Retourne un message d'erreur ou null. */
export function validateProjectImage(file: File): string | null {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
    return "Format non supporte. Utilisez JPG, PNG, WEBP, AVIF, GIF ou SVG.";
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "Le fichier est trop lourd. Taille maximum: 5MB.";
  }

  return null;
}

function buildImagePath(fileName: string) {
  const cleanedName = fileName.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `projects/${uniqueSuffix}-${cleanedName}`;
}

function normalizeProjectTitle(title: string | undefined) {
  const trimmed = title?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "Projet sans titre";
}

/**
 * `summary` refuse les chaines vides en base : on retombe sur un texte neutre
 * plutot que de laisser l'insertion echouer sur la contrainte CHECK.
 */
function normalizeProjectSummary(description: string | undefined) {
  const trimmed = description?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "Aucune description fournie.";
}

function mapProjectRow(row: ProjectRow): PortfolioProject {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.summary ?? "",
    image_url: row.image_url,
    image_path: row.image_path,
    featured: row.featured ?? false,
    created_at: row.created_at,
  };
}

export async function listProjects(limit = 100): Promise<PortfolioProject[]> {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select(SELECT_COLUMNS)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as ProjectRow[]).map(mapProjectRow);
}

export async function createProject(
  payload: CreateProjectPayload,
): Promise<PortfolioProject> {
  assertSupabaseConfigured();

  const validationError = validateProjectImage(payload.imageFile);
  if (validationError) {
    throw new Error(validationError);
  }

  const imagePath = buildImagePath(payload.imageFile.name);
  const storage = supabase.storage.from(STORAGE_BUCKET);

  const { error: uploadError } = await storage.upload(imagePath, payload.imageFile, {
    cacheControl: "3600",
    contentType: payload.imageFile.type,
    upsert: false,
  });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const {
    data: { publicUrl },
  } = storage.getPublicUrl(imagePath);

  const { data, error: insertError } = await supabase
    .from(TABLE_NAME)
    .insert({
      title: normalizeProjectTitle(payload.title),
      category: payload.category,
      summary: normalizeProjectSummary(payload.description),
      image_url: publicUrl,
      image_path: imagePath,
      featured: payload.featured ?? false,
    })
    .select(SELECT_COLUMNS)
    .single();

  if (insertError) {
    await storage.remove([imagePath]);
    throw new Error(insertError.message);
  }

  return mapProjectRow(data as ProjectRow);
}

export async function updateProject(
  payload: UpdateProjectPayload,
): Promise<PortfolioProject> {
  assertSupabaseConfigured();

  const storage = supabase.storage.from(STORAGE_BUCKET);
  let nextImagePath = payload.currentImagePath;
  let nextImageUrl = payload.currentImageUrl;
  let uploadedImagePath: string | null = null;

  if (payload.imageFile) {
    const validationError = validateProjectImage(payload.imageFile);
    if (validationError) {
      throw new Error(validationError);
    }

    uploadedImagePath = buildImagePath(payload.imageFile.name);

    const { error: uploadError } = await storage.upload(
      uploadedImagePath,
      payload.imageFile,
      {
        cacheControl: "3600",
        contentType: payload.imageFile.type,
        upsert: false,
      },
    );

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const {
      data: { publicUrl },
    } = storage.getPublicUrl(uploadedImagePath);

    nextImagePath = uploadedImagePath;
    nextImageUrl = publicUrl;
  }

  const updatePayload: Record<string, unknown> = {
    title: normalizeProjectTitle(payload.title),
    category: payload.category,
    summary: normalizeProjectSummary(payload.description),
    image_url: nextImageUrl,
    image_path: nextImagePath,
    updated_at: new Date().toISOString(),
  };

  if (payload.featured !== undefined) {
    updatePayload.featured = payload.featured;
  }

  const { data, error: updateError } = await supabase
    .from(TABLE_NAME)
    .update(updatePayload)
    .eq("id", payload.id)
    .select(SELECT_COLUMNS)
    .maybeSingle();

  if (updateError) {
    if (uploadedImagePath) {
      await storage.remove([uploadedImagePath]);
    }

    throw new Error(updateError.message);
  }

  if (!data) {
    if (uploadedImagePath) {
      await storage.remove([uploadedImagePath]);
    }

    throw new Error(
      "Mise a jour impossible: ce compte n'a pas les droits admin (table public.admins).",
    );
  }

  if (
    uploadedImagePath &&
    payload.currentImagePath &&
    payload.currentImagePath !== uploadedImagePath
  ) {
    const { error: cleanupError } = await storage.remove([payload.currentImagePath]);
    if (cleanupError) {
      console.warn("Project image cleanup failed:", cleanupError.message);
    }
  }

  return mapProjectRow(data as ProjectRow);
}

export async function deleteProject(project: {
  id: string;
  image_path: string | null;
}) {
  assertSupabaseConfigured();

  // Un DELETE filtre par RLS ne remonte pas d'erreur : on demande la ligne
  // supprimee pour distinguer "supprime" de "refuse faute de droits".
  const { data, error: deleteError } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq("id", project.id)
    .select("id")
    .maybeSingle();

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (!data) {
    throw new Error(
      "Suppression impossible: ce compte n'a pas les droits admin (table public.admins).",
    );
  }

  if (project.image_path) {
    const { error: storageError } = await supabase
      .storage
      .from(STORAGE_BUCKET)
      .remove([project.image_path]);

    if (storageError) {
      console.warn("Project image cleanup failed:", storageError.message);
    }
  }
}
