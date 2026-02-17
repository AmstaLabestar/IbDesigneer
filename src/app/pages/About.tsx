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
      title: "Creativite",
      description: "Des designs uniques qui captivent et racontent une histoire",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Attention meticuleuse aux details pour un resultat parfait",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Toujours a l'affut des dernieres tendances et techniques",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Engagement envers la qualite et la satisfaction client",
    },
  ];

  return (
    <div className="pb-20 pt-24 min-[390px]:pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-3.5 min-[360px]:px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-sm md:hidden min-[390px]:max-w-md">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3.5 rounded-2xl border border-[var(--site-primary)]/25 bg-gradient-to-br from-[var(--site-primary)]/18 via-[var(--site-bg-alt)] to-[var(--site-secondary)]/12 p-3.5 shadow-[0_16px_36px_rgba(2,6,23,0.35)] min-[360px]:mb-4 min-[360px]:p-4 min-[390px]:mb-5 min-[390px]:rounded-3xl min-[390px]:p-5"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--site-text-muted)]">
              Mon univers
            </p>
            <h1 className="mt-2 text-[1.8rem] font-bold leading-[1.12] min-[360px]:text-2xl min-[390px]:text-3xl">
              A propos de{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Moi
              </span>
            </h1>
            <p className="mt-2 text-[12px] text-[var(--site-text-muted)] min-[360px]:text-[13px] min-[390px]:text-sm">
              Designer graphique passionne avec plus de 5 ans d'experience.
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="relative mb-4 overflow-hidden rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] min-[390px]:mb-5 min-[390px]:rounded-3xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--site-primary)]/18 to-[var(--site-secondary)]/14" />
            <ImageWithFallback
              src={ABOUT_IMAGE_CANDIDATES[0]}
              fallbackSrcs={[...ABOUT_IMAGE_CANDIDATES.slice(1), "/images/profi1r.png"]}
              alt="Designer Profile"
              className="relative z-10 h-[20rem] w-full object-cover min-[360px]:h-[21rem] min-[390px]:h-[23rem]"
            />
            <div className="absolute bottom-2.5 right-2.5 z-20 rounded-xl border border-[var(--site-primary)]/25 bg-[var(--site-bg)]/90 p-2 backdrop-blur-md min-[360px]:bottom-3 min-[360px]:right-3 min-[360px]:rounded-2xl min-[360px]:p-3">
              <p className="text-base font-bold bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-secondary)] bg-clip-text text-transparent min-[360px]:text-lg">
                5+
              </p>
              <p className="text-[11px] text-[var(--site-text-muted)]">Annees d'experience</p>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mb-4 rounded-2xl border border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] p-3.5 min-[360px]:mb-5 min-[360px]:p-4"
          >
            <h2 className="text-lg font-bold min-[360px]:text-xl">Designer Graphique & Creatif Visuel</h2>
            <div className="mt-2.5 space-y-2.5 text-[13px] text-[var(--site-text-muted)] min-[390px]:mt-3 min-[390px]:space-y-3 min-[390px]:text-sm">
              <p>
                Passionne par le design depuis mon plus jeune age, j'ai developpe une
                expertise pointue dans la creation d'identites visuelles fortes.
              </p>
              <p>
                Mon approche combine creativite artistique et strategie marketing pour
                creer des designs qui captivent et convertissent.
              </p>
            </div>
            <Link to="/contact" className="mt-4 block">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="min-h-10 w-full rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-3.5 py-2.5 text-[13px] font-semibold shadow-lg shadow-[var(--site-secondary)]/35 min-[360px]:min-h-11 min-[360px]:px-4 min-[360px]:py-3 min-[360px]:text-sm"
              >
                Travaillons ensemble
              </motion.button>
            </Link>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 min-[360px]:mb-5"
          >
            <h2 className="mb-2.5 text-lg font-bold min-[360px]:mb-3 min-[360px]:text-xl">Mes Valeurs</h2>
            <div className="space-y-2.5 min-[390px]:space-y-3">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-[var(--site-primary)]/20 bg-gradient-to-br from-[var(--site-primary)]/12 to-[var(--site-secondary)]/10 p-3.5 min-[360px]:p-4"
                >
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] min-[360px]:h-10 min-[360px]:w-10">
                    <value.icon className="h-4 w-4 min-[360px]:h-5 min-[360px]:w-5" />
                  </div>
                  <h3 className="text-sm font-bold min-[360px]:text-base">{value.title}</h3>
                  <p className="mt-1 text-[13px] text-[var(--site-text-muted)] min-[360px]:text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-2.5 text-lg font-bold min-[360px]:mb-3 min-[360px]:text-xl">Competences</h2>
            <p className="mb-2.5 text-[13px] text-[var(--site-text-muted)] min-[360px]:mb-3 min-[360px]:text-sm">
              Maitrise complete des outils professionnels et techniques de design.
            </p>
            <div className="flex flex-wrap gap-1.5 min-[360px]:gap-2">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/15 px-2.5 py-1 text-[11px] font-semibold min-[360px]:px-3 min-[360px]:py-1.5 min-[360px]:text-xs"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>

        <div className="hidden md:block">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              A Propos de{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                Moi
              </span>
            </h1>
            <p className="text-xl text-[var(--site-text-muted)] max-w-2xl mx-auto">
              Designer graphique passionne avec plus de 5 ans d'experience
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
                    "/images/profi1r.png",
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
                  <div className="text-sm text-[var(--site-text-muted)]">Annees<br />d'experience</div>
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
                Designer Graphique & Creatif Visuel
              </h2>
              <div className="space-y-4 text-lg text-[var(--site-text-muted)]">
                <p>
                  Passionne par le design depuis mon plus jeune age, j'ai developpe
                  une expertise pointue dans la creation d'identites visuelles fortes
                  et memorables.
                </p>
                <p>
                  Mon approche combine creativite artistique et strategie marketing
                  pour creer des designs qui non seulement captivent visuellement,
                  mais qui generent aussi des resultats concrets pour mes clients.
                </p>
                <p>
                  J'ai eu la chance de collaborer avec plus de 80 clients a travers
                  divers secteurs, en livrant plus de 150 projets reussis allant de
                  l'identite de marque aux campagnes publicitaires complexes.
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
              Competences & Expertise
            </h2>
            <p className="text-xl text-[var(--site-text-muted)] mb-12 max-w-2xl mx-auto">
              Maitrise complete des outils professionnels et techniques de design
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
    </div>
  );
}
