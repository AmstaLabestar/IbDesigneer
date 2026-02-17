import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { Palette, Lightbulb, Target, Award } from "lucide-react";

const ABOUT_IMAGE_CANDIDATES = [
  "/image/about.jpg",
  "/image/about.png",
  "/image/about-hero.jpg",
  "/image/about-hero.png",
  "/image/apropos.jpg",
  "/image/apropos.png",
];

export function About() {
  const skills = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe InDesign",
    "After Effects",
    "Figma",
    "Branding",
    "Typography",
    "Photo Retouching",
    "Print Design",
    "Digital Design",
    "UI/UX Design",
    "Motion Graphics",
  ];

  const values = [
    {
      icon: Palette,
      title: "Créativité",
      description: "Des designs uniques qui captivent et racontent une histoire",
    },
    {
      icon: Target,
      title: "Précision",
      description: "Attention méticuleuse aux détails pour un résultat parfait",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Toujours à l'affût des dernières tendances et techniques",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Engagement envers la qualité et la satisfaction client",
    },
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            À Propos de{" "}
            <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
              Moi
            </span>
          </h1>
          <p className="text-xl text-[var(--site-text-muted)] max-w-2xl mx-auto">
            Designer graphique passionné avec plus de 5 ans d'expérience
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--site-primary)]/30 to-[var(--site-secondary)]/30 mix-blend-overlay" />
              <ImageWithFallback
                src={ABOUT_IMAGE_CANDIDATES[0]}
                fallbackSrcs={[
                  ...ABOUT_IMAGE_CANDIDATES.slice(1),
                  "/public/images/profi1r.png",
                ]}
                alt="Designer Profile"
                className="w-full h-auto"
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-[var(--site-bg)]/90 backdrop-blur-xl border border-[var(--site-primary)]/30 rounded-2xl p-6 shadow-2xl"
            >
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                  5+
                </div>
                <div className="text-sm text-[var(--site-text-muted)]">Années<br />d'expérience</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Designer Graphique & Créatif Visuel
            </h2>
            <div className="space-y-4 text-lg text-[var(--site-text-muted)]">
              <p>
                Passionné par le design depuis mon plus jeune âge, j'ai développé
                une expertise pointue dans la création d'identités visuelles fortes
                et mémorables.
              </p>
              <p>
                Mon approche combine créativité artistique et stratégie marketing
                pour créer des designs qui non seulement captivent visuellement,
                mais qui génèrent aussi des résultats concrets pour mes clients.
              </p>
              <p>
                J'ai eu la chance de collaborer avec plus de 80 clients à travers
                divers secteurs, en livrant plus de 150 projets réussis allant de
                l'identité de marque aux campagnes publicitaires complexes.
              </p>
            </div>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-8 py-4 bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] rounded-full font-semibold shadow-lg shadow-[var(--site-secondary)]/50"
              >
                Travaillons ensemble
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Mes Valeurs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-[var(--site-primary)]/10 to-[var(--site-secondary)]/10 border border-[var(--site-primary)]/20 hover:border-[var(--site-primary)]/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-[var(--site-text-muted)]">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Compétences & Expertise
          </h2>
          <p className="text-xl text-[var(--site-text-muted)] mb-12 max-w-2xl mx-auto">
            Maîtrise complète des outils professionnels et techniques de design
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="px-6 py-3 bg-gradient-to-br from-[var(--site-primary)]/20 to-[var(--site-secondary)]/20 rounded-full border border-[var(--site-primary)]/30 hover:border-[var(--site-primary)]/50 transition-all duration-300 cursor-default"
              >
                <span className="font-semibold">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

