import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, Layers3 } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { listProjects } from "../lib/projects";
import { isSupabaseConfigured } from "../lib/supabase";

type Project = {
  id: string | number;
  title: string;
  category: string;
  image: string;
  description: string;
};

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoadingRemoteProjects, setIsLoadingRemoteProjects] = useState(false);
  const [projectsError, setProjectsError] = useState<string | null>(null);

  const loadRemoteProjects = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjectsError(
        "Supabase n'est pas configure. Renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans le fichier .env, puis relancez `npm run dev`.",
      );
      return;
    }

    setIsLoadingRemoteProjects(true);
    setProjectsError(null);

    try {
      const data = await listProjects(200);
      const mappedProjects: Project[] = data.map((project) => ({
        id: project.id,
        title: project.title?.trim() || "Projet sans titre",
        category: project.category,
        image: project.image_url,
        description: project.description?.trim() || "",
      }));

      setProjects(mappedProjects);
    } catch (error) {
      setProjectsError(
        error instanceof Error ? error.message : "Impossible de charger les projets.",
      );
    } finally {
      setIsLoadingRemoteProjects(false);
    }
  }, []);

  useEffect(() => {
    void loadRemoteProjects();
  }, [loadRemoteProjects]);

  const categories = useMemo(
    () => ["Tous", ...new Set(projects.map((project) => project.category))],
    [projects],
  );

  const filteredProjects =
    activeFilter === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleNext = () => {
    if (!selectedProject || filteredProjects.length === 0) {
      return;
    }

    const currentIndex = filteredProjects.findIndex(
      (project) => project.id === selectedProject.id,
    );
    const nextIndex = (currentIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedProject || filteredProjects.length === 0) {
      return;
    }

    const currentIndex = filteredProjects.findIndex(
      (project) => project.id === selectedProject.id,
    );
    const prevIndex =
      currentIndex === 0 ? filteredProjects.length - 1 : currentIndex - 1;
    setSelectedProject(filteredProjects[prevIndex]);
  };

  return (
    <div className="pb-20 pt-24 min-[390px]:pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-3.5 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-sm md:hidden min-[390px]:max-w-md">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3.5 rounded-2xl border border-[var(--site-primary)]/25 bg-gradient-to-br from-[var(--site-primary)]/18 via-[var(--site-bg-alt)] to-[var(--site-secondary)]/12 p-3.5 shadow-[0_18px_40px_rgba(2,6,23,0.35)] min-[360px]:mb-4 min-[360px]:p-4 min-[390px]:mb-5 min-[390px]:rounded-3xl min-[390px]:p-5"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--site-text-muted)]">
              Portfolio
            </p>
            <h1 className="mt-2 text-[1.8rem] font-bold leading-[1.12] min-[360px]:text-2xl min-[390px]:text-3xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Projets
              </span>
            </h1>
            <p className="mt-2 text-[12px] text-[var(--site-text-muted)] min-[360px]:text-[13px] min-[390px]:text-sm">
              Explore mes derniers travaux en format mobile, rapidement et clairement.
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-bg)]/65 px-2.5 py-1 text-[11px] text-[var(--site-text-muted)] min-[360px]:mt-3 min-[360px]:px-3 min-[360px]:py-1.5 min-[390px]:mt-4 min-[390px]:gap-2 min-[390px]:text-xs">
              <Layers3 className="h-3 w-3 min-[360px]:h-3.5 min-[360px]:w-3.5" />
              {projects.length} projet{projects.length > 1 ? "s" : ""} publie
              {projects.length > 1 ? "s" : ""}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-3.5 flex gap-1.5 overflow-x-auto pb-1 min-[360px]:mb-4 min-[390px]:mb-5 min-[390px]:gap-2"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(category)}
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all duration-300 min-[360px]:px-3.5 min-[360px]:py-2 min-[360px]:text-xs min-[390px]:px-4 min-[390px]:text-sm ${
                  activeFilter === category
                    ? "border-[var(--site-secondary)]/30 bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] text-white shadow-lg shadow-[var(--site-secondary)]/35"
                    : "border-[var(--site-primary)]/20 bg-[var(--site-primary)]/15 text-[var(--site-text-muted)]"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {isLoadingRemoteProjects && (
            <p className="mb-4 rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] px-3.5 py-3 text-center text-[13px] text-[var(--site-text-muted)] min-[390px]:mb-5 min-[390px]:px-4 min-[390px]:py-4 min-[390px]:text-sm">
              Chargement des projets...
            </p>
          )}

          {projectsError && (
            <p className="mb-4 rounded-2xl border border-red-500/25 bg-red-500/10 px-3.5 py-2.5 text-[13px] text-red-300 min-[390px]:mb-5 min-[390px]:px-4 min-[390px]:py-3 min-[390px]:text-sm">
              {projectsError}
            </p>
          )}

          <div className="space-y-3.5 min-[390px]:space-y-4">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleProjectClick(project)}
                className="overflow-hidden rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] shadow-[0_14px_34px_rgba(2,6,23,0.35)] min-[390px]:rounded-3xl"
              >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-44 w-full object-cover min-[360px]:h-48 min-[390px]:h-56"
                    loading="lazy"
                  />
                  <span className="absolute left-2 top-2 rounded-full border border-[var(--site-primary)]/30 bg-[var(--site-bg)]/80 px-2 py-0.5 text-[10px] font-medium text-[var(--site-text)] backdrop-blur-md min-[360px]:left-2.5 min-[360px]:top-2.5 min-[360px]:px-2.5 min-[360px]:py-1 min-[360px]:text-[11px] min-[390px]:left-3 min-[390px]:top-3 min-[390px]:px-3 min-[390px]:text-xs">
                    {project.category}
                  </span>
                </div>
                <div className="space-y-2.5 p-3 min-[390px]:space-y-3 min-[390px]:p-4">
                  <h3 className="line-clamp-2 text-[15px] font-bold min-[390px]:text-lg">{project.title}</h3>
                  <p className="line-clamp-2 text-[13px] text-[var(--site-text-muted)] min-[390px]:text-sm">
                    {project.description || "Aucune description fournie."}
                  </p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleProjectClick(project);
                    }}
                    className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-3.5 text-[13px] font-semibold text-white min-[360px]:min-h-11 min-[360px]:px-4 min-[360px]:text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    Voir le projet
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>

          {!isLoadingRemoteProjects && !projectsError && filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 text-center min-[390px]:py-14"
            >
              <p className="text-sm text-[var(--site-text-muted)] min-[390px]:text-base">
                Aucun projet dans cette categorie pour le moment.
              </p>
            </motion.div>
          )}
        </div>

        <div className="hidden md:block">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="mb-6 text-5xl font-bold md:text-6xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Projets
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-[var(--site-text-muted)]">
              Decouvrez mes realisations en design graphique, publicite et retouche photo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12 flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(category)}
                className={`rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] text-white shadow-lg shadow-[var(--site-secondary)]/50"
                    : "bg-[var(--site-primary)]/20 text-[var(--site-text-muted)] hover:bg-[var(--site-primary)]/30"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {isLoadingRemoteProjects && (
            <p className="mb-6 text-center text-[var(--site-text-muted)]">
              Chargement des projets...
            </p>
          )}

          {projectsError && (
            <p className="mb-6 text-center text-red-400">{projectsError}</p>
          )}

          <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  {...project}
                  onClick={() => handleProjectClick(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {!isLoadingRemoteProjects && !projectsError && filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <p className="text-xl text-[var(--site-text-muted)]">
                Aucun projet dans cette categorie pour le moment.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}
