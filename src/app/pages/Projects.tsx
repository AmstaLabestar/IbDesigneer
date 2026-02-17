import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    "Tous",
    "Affiches publicitaires",
    "Affiches évènementielles",
    "Affiches hebdomadaires",
    "Retouche photo",
    "Divers",
  ];

  const projects: Project[] = [
    {
      id: 1,
      title: "Campagne Publicitaire Été 2025",
      category: "Affiches publicitaires",
      image: "https://images.unsplash.com/photo-1714371981396-b22e88a23437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlcnRpc2luZyUyMHBvc3RlciUyMGRlc2lnbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTMxODU3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Conception d'une campagne publicitaire complète pour le lancement d'une collection été. Design moderne et dynamique avec une palette de couleurs vibrante.",
    },
    {
      id: 2,
      title: "Festival de Musique 2025",
      category: "Affiches évènementielles",
      image: "https://images.unsplash.com/photo-1758978029869-55b1223f0878?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHBvc3RlciUyMGNvbmNlcnQlMjBtdXNpY3xlbnwxfHx8fDE3NzEzMTg1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Affiche événementielle pour un festival de musique électronique. Typographie audacieuse et effets visuels captivants.",
    },
    {
      id: 3,
      title: "Identité Visuelle Premium",
      category: "Divers",
      image: "https://images.unsplash.com/photo-1770315200927-b7282cffbd45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBncmFwaGljJTIwZGVzaWduJTIwYnJhbmRpbmd8ZW58MXx8fHwxNzcxMzE4NTc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Création d'une identité visuelle complète pour une marque de luxe. Logo, charte graphique et déclinaisons.",
    },
    {
      id: 4,
      title: "Manipulation Photo Artistique",
      category: "Retouche photo",
      image: "https://images.unsplash.com/photo-1735197340092-2bd08342f1f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMG1hbmlwdWxhdGlvbiUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzcxMzE4NTc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Retouche photo avancée et manipulation digitale pour créer une composition surréaliste unique.",
    },
    {
      id: 5,
      title: "Affiche Minimaliste",
      category: "Affiches hebdomadaires",
      image: "https://images.unsplash.com/photo-1516715337554-9827022cdb29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHBvc3RlciUyMG1pbmltYWwlMjBkZXNpZ258ZW58MXx8fHwxNzcxMzE4NTc3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Design minimaliste pour une série d'affiches hebdomadaires. Approche épurée et moderne.",
    },
    {
      id: 6,
      title: "Typographie Moderne",
      category: "Divers",
      image: "https://images.unsplash.com/photo-1765978856539-b9247f2e0d5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwbW9kZXJufGVufDF8fHx8MTc3MTI1MjkzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Exploration typographique avec des compositions modernes et expérimentales.",
    },
    {
      id: 7,
      title: "Campagne Réseaux Sociaux",
      category: "Affiches publicitaires",
      image: "https://images.unsplash.com/photo-1714371981396-b22e88a23437?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlcnRpc2luZyUyMHBvc3RlciUyMGRlc2lnbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTMxODU3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Série de visuels optimisés pour les réseaux sociaux avec fort engagement.",
    },
    {
      id: 8,
      title: "Affiche Conférence Tech",
      category: "Affiches évènementielles",
      image: "https://images.unsplash.com/photo-1758978029869-55b1223f0878?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHBvc3RlciUyMGNvbmNlcnQlMjBtdXNpY3xlbnwxfHx8fDE3NzEzMTg1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Design d'affiche pour une conférence tech avec une approche futuriste.",
    },
    {
      id: 9,
      title: "Retouche Portrait Pro",
      category: "Retouche photo",
      image: "https://images.unsplash.com/photo-1735197340092-2bd08342f1f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMG1hbmlwdWxhdGlvbiUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzcxMzE4NTc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Retouche professionnelle de portraits avec une attention particulière aux détails.",
    },
  ];

  const filteredProjects =
    activeFilter === "Tous"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleNext = () => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  const handlePrev = () => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    const prevIndex = currentIndex === 0 ? filteredProjects.length - 1 : currentIndex - 1;
    setSelectedProject(filteredProjects[prevIndex]);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Mes{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#3B82F6] to-[#B91C1C] bg-clip-text text-transparent">
              Projets
            </span>
          </h1>
          <p className="text-xl text-[#CBD5E1] max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations en design graphique,
            publicité et retouche photo
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === category
                  ? "bg-gradient-to-r from-[#B91C1C] to-[#DC2626] text-white shadow-lg shadow-[#B91C1C]/50"
                  : "bg-[#1E3A8A]/20 text-[#CBD5E1] hover:bg-[#1E3A8A]/30"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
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

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-xl text-[#CBD5E1]">
              Aucun projet dans cette catégorie pour le moment
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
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
