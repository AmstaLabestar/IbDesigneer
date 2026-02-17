import { assertSupabaseConfigured, supabase } from "./supabase";

export type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  image_url: string;
  image_path: string | null;
  created_at: string;
};

export type CreateProjectPayload = {
  title?: string;
  category: string;
  description?: string;
  imageFile: File;
};

export type UpdateProjectPayload = {
  id: string;
  title?: string;
  category: string;
  description?: string;
  imageFile?: File | null;
  currentImagePath: string | null;
  currentImageUrl: string;
};

const TABLE_NAME = "projects";
const STORAGE_BUCKET = "project-images";

function buildImagePath(fileName: string) {
  const cleanedName = fileName.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `projects/${uniqueSuffix}-${cleanedName}`;
}

function normalizeProjectTitle(title: string | undefined) {
  const trimmed = title?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "Projet sans titre";
}

function normalizeProjectDescription(description: string | undefined) {
  return description?.trim() ?? "";
}

export async function listProjects(limit = 100): Promise<PortfolioProject[]> {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select("id,title,category,description,image_url,image_path,created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as PortfolioProject[];
}

export async function createProject(
  payload: CreateProjectPayload,
): Promise<PortfolioProject> {
  assertSupabaseConfigured();

  const imagePath = buildImagePath(payload.imageFile.name);
  const storage = supabase.storage.from(STORAGE_BUCKET);

  const { error: uploadError } = await storage.upload(imagePath, payload.imageFile, {
    cacheControl: "3600",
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
      description: normalizeProjectDescription(payload.description),
      image_url: publicUrl,
      image_path: imagePath,
    })
    .select("id,title,category,description,image_url,image_path,created_at")
    .single();

  if (insertError) {
    await storage.remove([imagePath]);
    throw new Error(insertError.message);
  }

  return data as PortfolioProject;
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
    uploadedImagePath = buildImagePath(payload.imageFile.name);

    const { error: uploadError } = await storage.upload(
      uploadedImagePath,
      payload.imageFile,
      {
        cacheControl: "3600",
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

  const { data, error: updateError } = await supabase
    .from(TABLE_NAME)
    .update({
      title: normalizeProjectTitle(payload.title),
      category: payload.category,
      description: normalizeProjectDescription(payload.description),
      image_url: nextImageUrl,
      image_path: nextImagePath,
    })
    .eq("id", payload.id)
    .select("id,title,category,description,image_url,image_path,created_at")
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
      "Mise a jour impossible: verifiez la policy UPDATE RLS sur la table projects pour cet utilisateur.",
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

  return data as PortfolioProject;
}

export async function deleteProject(project: {
  id: string;
  image_path: string | null;
}) {
  assertSupabaseConfigured();

  const { error: deleteError } = await supabase
    .from(TABLE_NAME)
    .delete()
    .eq("id", project.id);

  if (deleteError) {
    throw new Error(deleteError.message);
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
