import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Sparkles, Award, Users } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const HOME_HERO_IMAGE_CANDIDATES = ["/images/profil3.jpg"];

export function Home() {
  const stats = [
    { icon: Award, label: "Projets realises", value: "150+" },
    { icon: Users, label: "Clients satisfaits", value: "80+" },
    { icon: Sparkles, label: "Annees d'experience", value: "5+" },
  ];

  return (
    <div className="pt-16 min-[390px]:pt-20">
      <div className="md:hidden">
        <section className="relative overflow-hidden pb-8 pt-3 min-[390px]:pb-10 min-[390px]:pt-4">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--site-bg)] via-[var(--site-primary)]/20 to-[var(--site-bg)]" />

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, 60, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-[var(--site-primary)]/15 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -60, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -left-24 bottom-4 h-64 w-64 rounded-full bg-[var(--site-secondary)]/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-md px-3.5 min-[360px]:px-4">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--site-primary)]/25 bg-[var(--site-primary)]/15 px-2.5 py-1 text-[11px] text-[var(--site-text-muted)] min-[360px]:mb-4 min-[360px]:gap-2 min-[360px]:px-3 min-[360px]:py-1.5 min-[360px]:text-xs"
            >
              <Sparkles className="h-3 w-3 text-[var(--site-primary-accent)] min-[360px]:h-3.5 min-[360px]:w-3.5" />
              Designer Graphique Professionnel
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-[1.95rem] font-bold leading-[1.08] min-[360px]:text-4xl min-[390px]:text-5xl"
            >
              Je transforme{" "}
              <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                vos idees
              </span>{" "}
              en visuels puissants
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="mt-2.5 text-[13px] text-[var(--site-text-muted)] min-[390px]:mt-3 min-[390px]:text-base"
            >
              Designer graphique specialise en identite visuelle, publicite et retouche
              photo.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 grid grid-cols-1 gap-2.5 min-[390px]:mt-5 min-[390px]:gap-3 min-[430px]:grid-cols-2"
            >
              <Link to="/projects" className="block">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] px-3.5 py-2.5 text-[13px] font-semibold shadow-lg shadow-[var(--site-primary)]/35 min-[360px]:min-h-11 min-[360px]:px-4 min-[360px]:py-3 min-[360px]:text-sm"
                >
                  Voir mes projets
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </Link>
              <Link to="/contact" className="block">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] px-3.5 py-2.5 text-[13px] font-semibold shadow-lg shadow-[var(--site-secondary)]/35 min-[360px]:min-h-11 min-[360px]:px-4 min-[360px]:py-3 min-[360px]:text-sm"
                >
                  Me contacter
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26 }}
              className="relative mt-5 min-[390px]:mt-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[var(--site-primary)]/25 shadow-[0_20px_44px_rgba(2,6,23,0.45)]">
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--site-primary)]/20 to-[var(--site-secondary)]/20 mix-blend-overlay" />
                <ImageWithFallback
                  src={HOME_HERO_IMAGE_CANDIDATES[0]}
                  fallbackSrcs={[
                    ...HOME_HERO_IMAGE_CANDIDATES.slice(1),
                    "https://images.unsplash.com/photo-1770048792381-55d47c183faa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwbW9ja3VwJTIwbGFwdG9wJTIwc2NyZWVufGVufDF8fHx8MTc3MTMxODU0MXww&ixlib=rb-4.1.0&q=80&w=1080",
                  ]}
                  alt="Design workspace"
                  className="h-[21rem] w-full object-cover min-[360px]:h-[22rem] min-[390px]:h-[24rem]"
                />
              </div>

              <div className="absolute -bottom-3 left-2.5 rounded-xl border border-[var(--site-primary)]/30 bg-[var(--site-bg)]/90 p-2.5 shadow-xl backdrop-blur-md min-[360px]:-bottom-4 min-[360px]:left-3 min-[360px]:rounded-2xl min-[360px]:p-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] min-[360px]:h-9 min-[360px]:w-9">
                    <Award className="h-3.5 w-3.5 min-[360px]:h-4 min-[360px]:w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold min-[360px]:text-base">150+</p>
                    <p className="text-xs text-[var(--site-text-muted)]">Projets realises</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-[var(--site-primary)]/20 bg-[var(--site-bg-alt)] py-8 min-[390px]:py-10">
          <div className="mx-auto max-w-md px-3.5 min-[360px]:px-4">
            <div className="grid grid-cols-1 gap-2.5 min-[390px]:gap-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-[var(--site-primary)]/20 bg-gradient-to-br from-[var(--site-primary)]/12 to-[var(--site-secondary)]/10 p-3.5 min-[360px]:p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] min-[360px]:h-11 min-[360px]:w-11">
                      <stat.icon className="h-4 w-4 min-[360px]:h-5 min-[360px]:w-5" />
                    </div>
                    <div>
                      <p className="text-xl font-bold min-[360px]:text-2xl">{stat.value}</p>
                      <p className="text-xs text-[var(--site-text-muted)] min-[360px]:text-sm">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8 min-[390px]:py-10">
          <div className="mx-auto max-w-md px-3.5 min-[360px]:px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl p-5 text-center min-[390px]:p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] opacity-90" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
              <div className="relative z-10">
                <h2 className="text-[1.4rem] font-bold leading-tight min-[360px]:text-2xl min-[390px]:text-3xl">
                  Pret a donner vie a votre projet ?
                </h2>
                <p className="mt-2 text-[13px] text-white/90 min-[390px]:text-base">
                  Travaillons ensemble pour creer quelque chose d'exceptionnel.
                </p>
                <Link to="/contact" className="mt-5 block">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="min-h-11 w-full rounded-xl bg-white px-4 py-3 text-sm font-bold text-[var(--site-primary)]"
                  >
                    Demarrer un projet
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <div className="hidden md:block">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--site-bg)] via-[var(--site-primary)]/20 to-[var(--site-bg)]" />

          {/* Animated Background Elements */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-20 right-20 w-96 h-96 bg-[var(--site-primary)]/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-20 left-20 w-96 h-96 bg-[var(--site-secondary)]/10 rounded-full blur-3xl"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--site-primary)]/20 backdrop-blur-sm rounded-full border border-[var(--site-primary)]/30 mb-6"
                >
                  <Sparkles className="w-4 h-4 text-[var(--site-primary-accent)]" />
                  <span className="text-sm text-[var(--site-text-muted)]">
                    Designer Graphique Professionnel
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                >
                  Je transforme{" "}
                  <span className="bg-gradient-to-r from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] bg-clip-text text-transparent">
                    vos idees
                  </span>{" "}
                  en visuels puissants
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-[var(--site-text-muted)] mb-8"
                >
                  Designer graphique specialise en identite visuelle, publicite et
                  retouche photo. Je cree des designs qui captivent et convertissent.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link to="/projects">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-gradient-to-r from-[var(--site-primary)] to-[var(--site-primary-accent)] rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[var(--site-primary)]/50 hover:shadow-[var(--site-primary)]/70 transition-shadow group"
                    >
                      Voir mes projets
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </Link>
                  <Link to="/contact">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-8 py-4 bg-gradient-to-r from-[var(--site-secondary)] to-[var(--site-secondary-accent)] rounded-full font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[var(--site-secondary)]/50 hover:shadow-[var(--site-secondary)]/70 transition-shadow"
                    >
                      Me contacter
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Right Content - Floating Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [-2, 2, -2],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[var(--site-primary)]/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-[var(--site-primary)]/20 to-[var(--site-secondary)]/20 mix-blend-overlay" />
                  <ImageWithFallback
                    src={HOME_HERO_IMAGE_CANDIDATES[0]}
                    fallbackSrcs={[
                      ...HOME_HERO_IMAGE_CANDIDATES.slice(1),
                      "https://images.unsplash.com/photo-1770048792381-55d47c183faa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwbW9ja3VwJTIwbGFwdG9wJTIwc2NyZWVufGVufDF8fHx8MTc3MTMxODU0MXww&ixlib=rb-4.1.0&q=80&w=1080",
                    ]}
                    alt="Design workspace"
                    className="w-full h-auto"
                  />
                </motion.div>

                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-[var(--site-bg)]/80 backdrop-blur-xl border border-[var(--site-primary)]/30 rounded-2xl p-6 shadow-2xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] flex items-center justify-center">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">150+</div>
                      <div className="text-sm text-[var(--site-text-muted)]">
                        Projets realises
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-[var(--site-bg-alt)] border-y border-[var(--site-primary)]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-[var(--site-primary)]/10 to-[var(--site-secondary)]/10 border border-[var(--site-primary)]/20 hover:border-[var(--site-primary)]/40 transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--site-primary)] to-[var(--site-primary-accent)] flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-[var(--site-text)] to-[var(--site-text-muted)] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-[var(--site-text-muted)]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--site-primary)] via-[var(--site-primary-accent)] to-[var(--site-secondary)] opacity-90" />
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Pret a donner vie a votre projet ?
                </h2>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Travaillons ensemble pour creer quelque chose d'exceptionnel
                </p>
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 bg-white text-[var(--site-primary)] rounded-full font-bold text-lg shadow-2xl hover:shadow-white/20 transition-shadow"
                  >
                    Demarrer un projet
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
