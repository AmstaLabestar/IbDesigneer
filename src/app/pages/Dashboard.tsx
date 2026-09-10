import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Navigate, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquare,
  Pencil,
  PlusCircle,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { listContactMessages, type ContactMessage } from "../lib/contactMessages";
import {
  createProject,
  deleteProject,
  listProjects,
  updateProject,
  validateProjectImage,
  type PortfolioProject,
} from "../lib/projects";
import { isSupabaseConfigured } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const PROJECT_CATEGORIES = [
  "Affiches publicitaires",
  "Affiches evenementielles",
  "Affiches hebdomadaires",
  "Retouche photo",
  "Divers",
];

const SUPABASE_NOT_CONFIGURED_MESSAGE =
  "Supabase n'est pas configure. Renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans le fichier .env, puis relancez `npm run dev`.";

const DASHBOARD_SECTIONS = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "add", icon: PlusCircle, label: "Ajouter projet" },
  { id: "messages", icon: MessageSquare, label: "Messages" },
] as const;

export function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAdmin, isLoading, signOut, user } = useAuth();
  const [activeSection, setActiveSection] = useState<
    "dashboard" | "add" | "messages"
  >("dashboard");
  const [formData, setFormData] = useState({
    title: "",
    category: PROJECT_CATEGORIES[0],
    description: "",
  });
  const [projectImageFile, setProjectImageFile] = useState<File | null>(null);
  const [projectImagePreviewUrl, setProjectImagePreviewUrl] = useState<string | null>(
    null,
  );
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(
    null,
  );
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [isSavingProject, setIsSavingProject] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);
  const [projectError, setProjectError] = useState<string | null>(null);
  const [projectSuccess, setProjectSuccess] = useState<string | null>(null);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [messagesError, setMessagesError] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjectError(SUPABASE_NOT_CONFIGURED_MESSAGE);
      return;
    }

    setIsLoadingProjects(true);
    setProjectError(null);

    try {
      const data = await listProjects(100);
      setProjects(data);
    } catch (error) {
      setProjectError(
        error instanceof Error ? error.message : "Impossible de charger les projets.",
      );
    } finally {
      setIsLoadingProjects(false);
    }
  }, []);

  const loadMessages = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setMessagesError(SUPABASE_NOT_CONFIGURED_MESSAGE);
      return;
    }

    setIsLoadingMessages(true);
    setMessagesError(null);

    try {
      const data = await listContactMessages(100);
      setMessages(data);
    } catch (error) {
      setMessagesError(
        error instanceof Error
          ? error.message
          : "Impossible de charger les messages.",
      );
    } finally {
      setIsLoadingMessages(false);
    }
  }, []);

  useEffect(() => {
    if (activeSection === "messages") {
      void loadMessages();
    }
  }, [activeSection, loadMessages]);

  useEffect(() => {
    if (activeSection === "dashboard") {
      void loadProjects();
    }
  }, [activeSection, loadProjects]);

  useEffect(() => {
    if (!projectImageFile) {
      setProjectImagePreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(projectImageFile);
    setProjectImagePreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [projectImageFile]);

  const mappedMessages = useMemo(
    () =>
      messages.map((message) => ({
        id: message.id,
        name: message.name,
        email: message.email,
        phone: message.phone,
        service: message.service,
        date: new Date(message.created_at).toLocaleString("fr-FR"),
        preview: message.message,
      })),
    [messages],
  );

  const projectsWithDisplayDate = useMemo(
    () =>
      projects.map((project) => ({
        ...project,
        displayTitle: (project.title ?? "").trim() || "Projet sans titre",
        displayDate: new Date(project.created_at).toLocaleDateString("fr-FR"),
      })),
    [projects],
  );

  const resetProjectForm = useCallback(() => {
    setFormData({
      title: "",
      category: PROJECT_CATEGORIES[0],
      description: "",
    });
    setProjectImageFile(null);
    setEditingProject(null);
  }, []);

  const openCreateProjectSection = useCallback(() => {
    resetProjectForm();
    setProjectError(null);
    setProjectSuccess(null);
    setActiveSection("add");
  }, [resetProjectForm]);

  const startProjectUpdate = useCallback((project: PortfolioProject) => {
    setEditingProject(project);
    setFormData({
      title: project.title ?? "",
      category: project.category,
      description: project.description ?? "",
    });
    setProjectImageFile(null);
    setProjectError(null);
    setProjectSuccess(null);
    setActiveSection("add");
  }, []);

  const cancelProjectUpdate = useCallback(() => {
    resetProjectForm();
    setProjectError(null);
    setProjectSuccess(null);
  }, [resetProjectForm]);

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setProjectError(null);
    setProjectSuccess(null);

    const isUpdating = Boolean(editingProject);

    if (!isSupabaseConfigured) {
      setProjectError(SUPABASE_NOT_CONFIGURED_MESSAGE);
      return;
    }

    if (!isUpdating && !projectImageFile) {
      setProjectError("Selectionnez une image avant de publier le projet.");
      return;
    }

    setIsSavingProject(true);

    try {
      if (isUpdating && editingProject) {
        await updateProject({
          id: editingProject.id,
          title: formData.title,
          category: formData.category,
          description: formData.description,
          imageFile: projectImageFile,
          currentImagePath: editingProject.image_path,
          currentImageUrl: editingProject.image_url,
        });
        setProjectSuccess("Projet mis a jour avec succes.");
        toast.success("Projet mis a jour avec succes.");
      } else if (projectImageFile) {
        await createProject({
          title: formData.title,
          category: formData.category,
          description: formData.description,
          imageFile: projectImageFile,
        });
        setProjectSuccess("Projet publie avec succes.");
        toast.success("Projet publie avec succes.");
      }

      resetProjectForm();
      await loadProjects();
      setActiveSection("dashboard");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Impossible d'enregistrer le projet.";
      setProjectError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSavingProject(false);
    }
  };

  const handleProjectImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0] ?? null;

    if (!file) {
      setProjectImageFile(null);
      return;
    }

    const validationError = validateProjectImage(file);

    if (validationError) {
      setProjectError(validationError);
      e.target.value = "";
      setProjectImageFile(null);
      return;
    }

    setProjectError(null);
    setProjectImageFile(file);
  };

  const handleDeleteProject = async (project: PortfolioProject) => {
    const projectTitle = (project.title ?? "").trim() || "Projet sans titre";

    if (!window.confirm(`Supprimer le projet "${projectTitle}" ?`)) {
      return;
    }

    setDeletingProjectId(project.id);
    setProjectError(null);
    setProjectSuccess(null);

    try {
      await deleteProject({
        id: project.id,
        image_path: project.image_path,
      });
      setProjects((prev) => prev.filter((item) => item.id !== project.id));
      setProjectSuccess("Projet supprime avec succes.");
      toast.success("Projet supprime avec succes.");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Impossible de supprimer le projet.";
      setProjectError(
        errorMessage,
      );
      toast.error(errorMessage);
    } finally {
      setDeletingProjectId(null);
    }
  };

  const handleSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);
    setProjectError(null);
    setProjectSuccess(null);

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      setProjectError(
        error instanceof Error ? error.message : "Impossible de se deconnecter.",
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 text-center text-[var(--site-text-muted)]">
        Verification de la session...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: `${location.pathname}${location.search}`,
          reason: "unauthorized",
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--site-bg)] pt-20">
      <div className="mx-auto w-full max-w-2xl space-y-4 px-4 pb-24 md:hidden">
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-4"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--site-text-muted)]">
            Espace admin
          </p>
          <div className="mt-2 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="mt-1 text-sm text-[var(--site-text-muted)]">
                Gere tes projets et messages depuis mobile.
              </p>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => void handleSignOut()}
              disabled={isSigningOut}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[var(--site-secondary)]/25 bg-[var(--site-secondary)]/10 text-[var(--site-secondary)] disabled:cursor-not-allowed disabled:opacity-60"
              aria-label={isSigningOut ? "Deconnexion en cours" : "Se deconnecter"}
            >
              {isSigningOut ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <LogOut className="h-5 w-5" />
              )}
            </motion.button>
          </div>
        </motion.section>

        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-2"
        >
          {DASHBOARD_SECTIONS.map((item) => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                item.id === "add"
                  ? openCreateProjectSection()
                  : setActiveSection(item.id)
              }
              className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-center text-[11px] font-medium transition-colors ${
                activeSection === item.id
                  ? "border-[var(--site-primary)]/30 bg-gradient-to-r from-[var(--site-primary)]/30 to-[var(--site-primary-accent)]/25 text-[var(--site-text)]"
                  : "border-[var(--site-primary)]/15 bg-[var(--site-bg-alt)] text-[var(--site-text-muted)]"
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </motion.nav>

        {activeSection === "dashboard" && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Mes Projets</h2>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={openCreateProjectSection}
                className="flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-4 text-sm font-semibold"
              >
                <PlusCircle className="h-4 w-4" />
                Ajouter
              </motion.button>
            </div>

            {!isSupabaseConfigured && (
              <p className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-2 text-sm text-[var(--site-text-muted)]">
                Configurez Supabase dans `.env` pour gerer les projets.
              </p>
            )}

            {projectError && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {projectError}
              </p>
            )}

            {projectSuccess && (
              <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
                {projectSuccess}
              </p>
            )}

            {isLoadingProjects && (
              <p className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-4 text-center text-sm text-[var(--site-text-muted)]">
                Chargement des projets...
              </p>
            )}

            {!isLoadingProjects && projectsWithDisplayDate.length === 0 && (
              <p className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-4 text-center text-sm text-[var(--site-text-muted)]">
                Aucun projet pour le moment.
              </p>
            )}

            {!isLoadingProjects && projectsWithDisplayDate.length > 0 && (
              <div className="space-y-3">
                {projectsWithDisplayDate.map((project) => (
                  <motion.article
                    key={project.id}
                    whileTap={{ scale: 0.99 }}
                    className="rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={project.image_url}
                        alt={project.displayTitle}
                        className="h-16 w-16 rounded-xl border border-[var(--site-primary)]/20 object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-base font-semibold">
                          {project.displayTitle}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--site-text-muted)]">
                          Categorie: {project.category}
                        </p>
                        <p className="mt-1 text-xs text-[var(--site-text-muted)]">
                          Date: {project.displayDate}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-end gap-2">
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        onClick={() => startProjectUpdate(project)}
                        className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--site-primary)]/25 px-3 text-sm text-[var(--site-text-muted)] transition-colors hover:bg-[var(--site-primary)]/15"
                        aria-label={`Mettre a jour ${project.displayTitle}`}
                      >
                        <Pencil className="h-4 w-4" />
                        Mettre a jour
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        disabled={deletingProjectId === project.id}
                        onClick={() => void handleDeleteProject(project)}
                        className="flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-[var(--site-secondary)]/20 transition-colors hover:bg-[var(--site-secondary)]/35 disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label={`Supprimer ${project.displayTitle}`}
                      >
                        {deletingProjectId === project.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </motion.button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </motion.section>
        )}

        {activeSection === "add" && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">
                {editingProject ? "Mettre a jour le Projet" : "Ajouter un Projet"}
              </h2>
              {editingProject && (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={cancelProjectUpdate}
                  className="min-h-11 rounded-xl border border-[var(--site-primary)]/25 px-4 text-sm text-[var(--site-text-muted)]"
                >
                  Annuler
                </motion.button>
              )}
            </div>
            <p className="mt-2 text-xs text-[var(--site-text-muted)]">
              Le titre et la description sont optionnels.
            </p>

            <form onSubmit={handleProjectSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-2 block text-sm">Titre du projet</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="min-h-11 w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                  placeholder="Optionnel (ex: Campagne Publicitaire 2026)"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">Categorie</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, category: e.target.value }))
                  }
                  required
                  className="min-h-11 w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                >
                  {PROJECT_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  rows={5}
                  className="w-full resize-none rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                  placeholder="Optionnel"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm">Image du projet</label>
                <label
                  htmlFor="project-image-mobile"
                  className="block cursor-pointer rounded-xl border-2 border-dashed border-[var(--site-primary)]/30 p-6 text-center transition-colors hover:border-[var(--site-primary)]/50"
                >
                  <Upload className="mx-auto mb-3 h-10 w-10 text-[var(--site-text-muted)]" />
                  <p className="mb-1 text-sm text-[var(--site-text-muted)]">
                    {editingProject
                      ? "Cliquez pour remplacer l'image actuelle"
                      : "Cliquez pour selectionner une image"}
                  </p>
                  <p className="text-xs text-[var(--site-text-muted)]/70">
                    PNG, JPG, WEBP, AVIF, GIF ou SVG jusqu'a 5MB
                  </p>
                  {projectImageFile && (
                    <p className="mt-2 text-xs text-[var(--site-primary-accent)]">
                      {projectImageFile.name}
                    </p>
                  )}
                  {editingProject && !projectImageFile && (
                    <p className="mt-2 text-xs text-[var(--site-text-muted)]">
                      Aucune nouvelle image: image actuelle conservee.
                    </p>
                  )}
                </label>
                <input
                  id="project-image-mobile"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml"
                  onChange={handleProjectImageChange}
                  className="sr-only"
                />
              </div>

              {editingProject && (
                <p className="text-xs text-[var(--site-text-muted)]">
                  Laissez l'image vide pour garder l'image existante.
                </p>
              )}

              {editingProject && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/60 p-3">
                    <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--site-text-muted)]">
                      Image actuelle
                    </p>
                    <img
                      src={editingProject.image_url}
                      alt={(editingProject.title ?? "").trim() || "Projet sans titre"}
                      className="h-32 w-full rounded-lg object-cover"
                    />
                  </div>
                  <div className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/60 p-3">
                    <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--site-text-muted)]">
                      Nouvelle image
                    </p>
                    {projectImagePreviewUrl ? (
                      <img
                        src={projectImagePreviewUrl}
                        alt="Nouvelle image selectionnee"
                        className="h-32 w-full rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-[var(--site-primary)]/25 px-3 text-center text-xs text-[var(--site-text-muted)]">
                        Aucune nouvelle image selectionnee.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {!isSupabaseConfigured && (
                <p className="text-sm text-[var(--site-text-muted)]">
                  Activez Supabase dans `.env` avant de publier des projets.
                </p>
              )}

              {projectError && <p className="text-sm text-red-400">{projectError}</p>}
              {projectSuccess && <p className="text-sm text-emerald-400">{projectSuccess}</p>}

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                disabled={isSavingProject || !isSupabaseConfigured}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] py-3 font-semibold shadow-lg shadow-[var(--site-secondary)]/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSavingProject && <Loader2 className="h-5 w-5 animate-spin" />}
                {isSavingProject
                  ? editingProject
                    ? "Mise a jour en cours..."
                    : "Publication en cours..."
                  : editingProject
                    ? "Mettre a jour le projet"
                    : "Publier le projet"}
              </motion.button>
            </form>
          </motion.section>
        )}

        {activeSection === "messages" && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Messages</h2>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => void loadMessages()}
                className="min-h-11 rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-primary)]/15 px-4 text-sm"
              >
                Rafraichir
              </motion.button>
            </div>

            {isLoadingMessages && (
              <p className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-4 text-center text-sm text-[var(--site-text-muted)]">
                Chargement des messages...
              </p>
            )}

            {messagesError && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {messagesError}
              </p>
            )}

            {!isLoadingMessages && !messagesError && mappedMessages.length === 0 && (
              <p className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3 py-4 text-center text-sm text-[var(--site-text-muted)]">
                Aucun message pour le moment.
              </p>
            )}

            <div className="space-y-3">
              {mappedMessages.map((message) => (
                <motion.article
                  key={message.id}
                  whileTap={{ scale: 0.99 }}
                  className="rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold">{message.name}</h3>
                      <a
                        href={`mailto:${message.email}`}
                        className="block truncate text-sm text-[var(--site-primary-accent)] hover:underline"
                      >
                        {message.email}
                      </a>
                      {message.phone && (
                        <a
                          href={`tel:${message.phone}`}
                          className="block truncate text-sm text-[var(--site-text-muted)] hover:underline"
                        >
                          {message.phone}
                        </a>
                      )}
                    </div>
                    <span className="shrink-0 text-[11px] text-[var(--site-text-muted)]">
                      {message.date}
                    </span>
                  </div>
                  <span className="mt-2 inline-block rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/10 px-2.5 py-0.5 text-[11px] text-[var(--site-text-muted)]">
                    {message.service}
                  </span>
                  <p className="mt-3 whitespace-pre-line text-sm text-[var(--site-text-muted)]">
                    {message.preview}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <div className="hidden h-[calc(100vh-5rem)] md:flex">
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 border-r border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-6"
        >
          <div className="mb-8">
            <h2 className="bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-secondary)] bg-clip-text text-2xl font-bold text-transparent">
              Admin Panel
            </h2>
          </div>

          <nav className="space-y-2">
            {DASHBOARD_SECTIONS.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                onClick={() =>
                  item.id === "add"
                    ? openCreateProjectSection()
                    : setActiveSection(item.id)
                }
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] text-white"
                    : "text-[var(--site-text-muted)] hover:bg-[var(--site-primary)]/20"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </motion.button>
            ))}

            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => void handleSignOut()}
              disabled={isSigningOut}
              className="mt-8 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[var(--site-secondary)] transition-all duration-300 hover:bg-[var(--site-secondary)]/10"
            >
              {isSigningOut ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <LogOut className="h-5 w-5" />
              )}
              {isSigningOut ? "Deconnexion..." : "Deconnexion"}
            </motion.button>
          </nav>
        </motion.aside>

        <main className="flex-1 overflow-auto p-8">
          {activeSection === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Mes Projets</h1>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={openCreateProjectSection}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-6 py-3 font-semibold"
                >
                  <PlusCircle className="h-5 w-5" />
                  Ajouter un projet
                </motion.button>
              </div>

              {!isSupabaseConfigured && (
                <p className="mb-4 text-sm text-[var(--site-text-muted)]">
                  Configurez Supabase dans `.env` pour gerer les projets.
                </p>
              )}

              {projectError && <p className="mb-4 text-red-400">{projectError}</p>}
              {projectSuccess && (
                <p className="mb-4 text-emerald-400">{projectSuccess}</p>
              )}

              <div className="overflow-hidden rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)]">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--site-primary)]/20">
                      <th className="p-4 text-left text-[var(--site-text-muted)]">Image</th>
                      <th className="p-4 text-left text-[var(--site-text-muted)]">Categorie</th>
                      <th className="p-4 text-left text-[var(--site-text-muted)]">Date</th>
                      <th className="p-4 text-right text-[var(--site-text-muted)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoadingProjects && (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-6 text-center text-[var(--site-text-muted)]"
                        >
                          Chargement des projets...
                        </td>
                      </tr>
                    )}

                    {!isLoadingProjects && projectsWithDisplayDate.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-6 text-center text-[var(--site-text-muted)]"
                        >
                          Aucun projet pour le moment.
                        </td>
                      </tr>
                    )}

                    {!isLoadingProjects &&
                      projectsWithDisplayDate.map((project) => (
                        <motion.tr
                          key={project.id}
                          whileHover={{ backgroundColor: "rgba(30, 58, 138, 0.1)" }}
                          className="border-b border-[var(--site-primary)]/10"
                        >
                          <td className="p-4">
                            <img
                              src={project.image_url}
                              alt={project.displayTitle}
                              className="h-14 w-14 rounded-lg border border-[var(--site-primary)]/20 object-cover"
                              loading="lazy"
                            />
                          </td>
                          <td className="p-4 text-[var(--site-text-muted)]">
                            <p className="font-medium">{project.category}</p>
                            <p className="text-xs">{project.displayTitle}</p>
                          </td>
                          <td className="p-4 text-[var(--site-text-muted)]">
                            {project.displayDate}
                          </td>
                          <td className="p-4">
                            <div className="flex justify-end gap-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => startProjectUpdate(project)}
                                className="rounded-lg border border-[var(--site-primary)]/25 p-2 text-[var(--site-text-muted)] transition-colors hover:bg-[var(--site-primary)]/15"
                                aria-label={`Mettre a jour ${project.displayTitle}`}
                              >
                                <Pencil className="h-4 w-4" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                disabled={deletingProjectId === project.id}
                                onClick={() => void handleDeleteProject(project)}
                                className="rounded-lg bg-[var(--site-secondary)]/20 p-2 transition-colors hover:bg-[var(--site-secondary)]/40 disabled:cursor-not-allowed disabled:opacity-50"
                                aria-label={`Supprimer ${project.displayTitle}`}
                              >
                                {deletingProjectId === project.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeSection === "add" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-4 flex items-center justify-between gap-4">
                <h1 className="text-3xl font-bold">
                  {editingProject ? "Mettre a jour un Projet" : "Ajouter un Projet"}
                </h1>
                {editingProject && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={cancelProjectUpdate}
                    className="rounded-xl border border-[var(--site-primary)]/25 px-4 py-2 text-sm text-[var(--site-text-muted)] transition-colors hover:bg-[var(--site-primary)]/15"
                  >
                    Annuler la mise a jour
                  </motion.button>
                )}
              </div>
              <p className="mb-8 text-sm text-[var(--site-text-muted)]">
                Le titre et la description sont optionnels.
              </p>

              <form
                onSubmit={handleProjectSubmit}
                className="max-w-2xl space-y-6 rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-8"
              >
                <div>
                  <label className="mb-2 block">Titre du projet</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                    placeholder="Optionnel (ex: Campagne Publicitaire 2026)"
                  />
                </div>

                <div>
                  <label className="mb-2 block">Categorie</label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, category: e.target.value }))
                    }
                    required
                    className="w-full rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                  >
                    {PROJECT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, description: e.target.value }))
                    }
                    rows={5}
                    className="w-full resize-none rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)] px-4 py-3 transition-colors focus:border-[var(--site-primary-accent)] focus:outline-none"
                    placeholder="Optionnel"
                  />
                </div>

                <div>
                  <label className="mb-2 block">Image du projet</label>
                  <label
                    htmlFor="project-image"
                    className="block cursor-pointer rounded-xl border-2 border-dashed border-[var(--site-primary)]/30 p-8 text-center transition-colors hover:border-[var(--site-primary)]/50"
                  >
                    <Upload className="mx-auto mb-4 h-12 w-12 text-[var(--site-text-muted)]" />
                    <p className="mb-2 text-[var(--site-text-muted)]">
                      {editingProject
                        ? "Cliquez pour remplacer l'image actuelle"
                        : "Cliquez pour selectionner une image"}
                    </p>
                    <p className="text-sm text-[var(--site-text-muted)]/60">
                      PNG, JPG, WEBP, AVIF, GIF ou SVG jusqu'a 5MB
                    </p>
                    {projectImageFile && (
                      <p className="mt-3 text-sm text-[var(--site-primary-accent)]">
                        {projectImageFile.name}
                      </p>
                    )}
                    {editingProject && !projectImageFile && (
                      <p className="mt-3 text-sm text-[var(--site-text-muted)]">
                        Aucune nouvelle image: image actuelle conservee.
                      </p>
                    )}
                  </label>
                  <input
                    id="project-image"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/svg+xml"
                    onChange={handleProjectImageChange}
                    className="sr-only"
                  />
                </div>

                {editingProject && (
                  <p className="text-xs text-[var(--site-text-muted)]">
                    Laissez l'image vide pour garder l'image existante.
                  </p>
                )}

                {editingProject && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/60 p-3">
                      <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--site-text-muted)]">
                        Image actuelle
                      </p>
                      <img
                        src={editingProject.image_url}
                        alt={(editingProject.title ?? "").trim() || "Projet sans titre"}
                        className="h-40 w-full rounded-lg object-cover"
                      />
                    </div>
                    <div className="rounded-xl border border-[var(--site-primary)]/20 bg-[var(--site-bg)]/60 p-3">
                      <p className="mb-2 text-xs uppercase tracking-[0.12em] text-[var(--site-text-muted)]">
                        Nouvelle image
                      </p>
                      {projectImagePreviewUrl ? (
                        <img
                          src={projectImagePreviewUrl}
                          alt="Nouvelle image selectionnee"
                          className="h-40 w-full rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-[var(--site-primary)]/25 px-3 text-center text-xs text-[var(--site-text-muted)]">
                          Aucune nouvelle image selectionnee.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {!isSupabaseConfigured && (
                  <p className="text-sm text-[var(--site-text-muted)]">
                    Activez Supabase dans `.env` avant de publier des projets.
                  </p>
                )}

                {projectError && <p className="text-sm text-red-400">{projectError}</p>}
                {projectSuccess && (
                  <p className="text-sm text-emerald-400">{projectSuccess}</p>
                )}

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSavingProject || !isSupabaseConfigured}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] py-4 font-semibold shadow-lg shadow-[var(--site-secondary)]/50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSavingProject && <Loader2 className="h-5 w-5 animate-spin" />}
                  {isSavingProject
                    ? editingProject
                      ? "Mise a jour en cours..."
                      : "Publication en cours..."
                    : editingProject
                      ? "Mettre a jour le projet"
                      : "Publier le projet"}
                </motion.button>
              </form>
            </motion.div>
          )}

          {activeSection === "messages" && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Messages</h1>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => void loadMessages()}
                  className="rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-primary)]/15 px-4 py-2 text-sm"
                >
                  Rafraichir
                </motion.button>
              </div>

              {isLoadingMessages && (
                <p className="text-[var(--site-text-muted)]">Chargement des messages...</p>
              )}

              {messagesError && <p className="text-red-400">{messagesError}</p>}

              {!isLoadingMessages && !messagesError && mappedMessages.length === 0 && (
                <p className="text-[var(--site-text-muted)]">
                  Aucun message pour le moment.
                </p>
              )}

              <div className="space-y-4">
                {mappedMessages.map((message) => (
                  <motion.div
                    key={message.id}
                    whileHover={{ x: 5 }}
                    className="cursor-pointer rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-6 transition-all hover:border-[var(--site-primary)]/40"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-bold">{message.name}</h3>
                        <a
                          href={`mailto:${message.email}`}
                          className="text-sm text-[var(--site-primary-accent)] hover:underline"
                        >
                          {message.email}
                        </a>
                        {message.phone && (
                          <a
                            href={`tel:${message.phone}`}
                            className="block text-sm text-[var(--site-text-muted)] hover:underline"
                          >
                            {message.phone}
                          </a>
                        )}
                      </div>
                      <span className="shrink-0 text-sm text-[var(--site-text-muted)]">
                        {message.date}
                      </span>
                    </div>
                    <span className="inline-block rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/10 px-3 py-1 text-xs text-[var(--site-text-muted)]">
                      {message.service}
                    </span>
                    <p className="mt-3 whitespace-pre-line text-[var(--site-text-muted)]">
                      {message.preview}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
