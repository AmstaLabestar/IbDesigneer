import { motion } from "motion/react";
import { Eye } from "lucide-react";

interface ProjectCardProps {
  id: number;
  title: string;
  category: string;
  image: string;
  onClick: () => void;
}

export function ProjectCard({ title, category, image, onClick }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 hover:border-[#1E3A8A]/40 transition-all duration-300"
      onClick={onClick}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent flex flex-col justify-end p-6"
      >
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <div className="text-sm text-[#3B82F6] mb-2">{category}</div>
          <h3 className="text-xl font-bold mb-4">{title}</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#B91C1C] to-[#DC2626] rounded-lg font-semibold"
          >
            <Eye className="w-4 h-4" />
            Voir le projet
          </motion.button>
        </div>
      </motion.div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/20 to-[#B91C1C]/20" />
      </div>
    </motion.div>
  );
}
