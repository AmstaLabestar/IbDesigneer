import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
      return;
    }

    setIsLoadingRemoteProjects(true);
    setProjectsError(null);

    try {
      const data = await listProjects(200);
      const mappedProjects: Project[] = data.map((project) => ({
        id: project.id,
        title: project.title,
        category: project.category,
        image: project.image_url,
        description: project.description,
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
    <div className="pb-20 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {filteredProjects.length === 0 && (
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
