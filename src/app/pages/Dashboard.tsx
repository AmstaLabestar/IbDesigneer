import { useState } from "react";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
  LogOut,
  Edit2,
  Trash2,
  Upload,
} from "lucide-react";

export function Dashboard() {
  const [activeSection, setActiveSection] = useState<"dashboard" | "add" | "messages">("dashboard");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
  });

  const mockProjects = [
    { id: 1, title: "Campagne Publicitaire", category: "Affiches publicitaires", date: "15/02/2026" },
    { id: 2, title: "Festival de Musique", category: "Affiches évènementielles", date: "12/02/2026" },
    { id: 3, title: "Identité Visuelle", category: "Divers", date: "10/02/2026" },
    { id: 4, title: "Retouche Portrait", category: "Retouche photo", date: "08/02/2026" },
  ];

  const mockMessages = [
    { id: 1, name: "Jean Dupont", email: "jean@example.com", date: "17/02/2026", preview: "Bonjour, je suis intéressé par..." },
    { id: 2, name: "Marie Martin", email: "marie@example.com", date: "16/02/2026", preview: "J'aimerais discuter d'un projet..." },
    { id: 3, name: "Pierre Durand", email: "pierre@example.com", date: "15/02/2026", preview: "Pouvez-vous me donner plus d'infos..." },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New project:", formData);
    alert("Projet ajouté avec succès !");
    setFormData({ title: "", category: "", description: "" });
    setShowAddForm(false);
  };

  return (
    <div className="pt-20 min-h-screen bg-[#0F172A]">
      <div className="flex h-[calc(100vh-5rem)]">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 bg-[#0A0F1E] border-r border-[#1E3A8A]/20 p-6"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#1E3A8A] to-[#B91C1C] bg-clip-text text-transparent">
              Admin Panel
            </h2>
          </div>

          <nav className="space-y-2">
            {[
              { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
              { id: "add", icon: PlusCircle, label: "Ajouter projet" },
              { id: "messages", icon: MessageSquare, label: "Messages" },
            ].map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ x: 5 }}
                onClick={() => setActiveSection(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] text-white"
                    : "text-[#CBD5E1] hover:bg-[#1E3A8A]/20"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </motion.button>
            ))}

            <motion.button
              whileHover={{ x: 5 }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#B91C1C] hover:bg-[#B91C1C]/10 transition-all duration-300 mt-8"
            >
              <LogOut className="w-5 h-5" />
              Déconnexion
            </motion.button>
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-8">
          {/* Dashboard Section */}
          {activeSection === "dashboard" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Mes Projets</h1>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveSection("add");
                    setShowAddForm(true);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-[#B91C1C] to-[#DC2626] rounded-xl font-semibold flex items-center gap-2"
                >
                  <PlusCircle className="w-5 h-5" />
                  Ajouter un projet
                </motion.button>
              </div>

              {/* Projects Table */}
              <div className="bg-[#0A0F1E] rounded-2xl border border-[#1E3A8A]/20 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#1E3A8A]/20">
                      <th className="text-left p-4 text-[#CBD5E1]">Titre</th>
                      <th className="text-left p-4 text-[#CBD5E1]">Catégorie</th>
                      <th className="text-left p-4 text-[#CBD5E1]">Date</th>
                      <th className="text-right p-4 text-[#CBD5E1]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProjects.map((project) => (
                      <motion.tr
                        key={project.id}
                        whileHover={{ backgroundColor: "rgba(30, 58, 138, 0.1)" }}
                        className="border-b border-[#1E3A8A]/10"
                      >
                        <td className="p-4 font-semibold">{project.title}</td>
                        <td className="p-4 text-[#CBD5E1]">{project.category}</td>
                        <td className="p-4 text-[#CBD5E1]">{project.date}</td>
                        <td className="p-4">
                          <div className="flex justify-end gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 rounded-lg bg-[#1E3A8A]/20 hover:bg-[#1E3A8A]/40 transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 rounded-lg bg-[#B91C1C]/20 hover:bg-[#B91C1C]/40 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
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

          {/* Add Project Section */}
          {activeSection === "add" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl font-bold mb-8">Ajouter un Projet</h1>

              <form
                onSubmit={handleSubmit}
                className="max-w-2xl bg-[#0A0F1E] rounded-2xl border border-[#1E3A8A]/20 p-8 space-y-6"
              >
                {/* Title */}
                <div>
                  <label className="block mb-2">Titre du projet</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-[#0F172A] border border-[#1E3A8A]/30 rounded-xl focus:outline-none focus:border-[#3B82F6] transition-colors"
                    placeholder="Ex: Campagne Publicitaire 2026"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block mb-2">Catégorie</label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-[#0F172A] border border-[#1E3A8A]/30 rounded-xl focus:outline-none focus:border-[#3B82F6] transition-colors"
                  >
                    <option value="">Sélectionner une catégorie</option>
                    <option value="Affiches publicitaires">Affiches publicitaires</option>
                    <option value="Affiches évènementielles">Affiches évènementielles</option>
                    <option value="Affiches hebdomadaires">Affiches hebdomadaires</option>
                    <option value="Retouche photo">Retouche photo</option>
                    <option value="Divers">Divers</option>
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#0F172A] border border-[#1E3A8A]/30 rounded-xl focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
                    placeholder="Décrivez votre projet..."
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block mb-2">Image du projet</label>
                  <div className="border-2 border-dashed border-[#1E3A8A]/30 rounded-xl p-8 text-center hover:border-[#1E3A8A]/50 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-[#CBD5E1]" />
                    <p className="text-[#CBD5E1] mb-2">
                      Glissez-déposez une image ou cliquez pour parcourir
                    </p>
                    <p className="text-sm text-[#CBD5E1]/60">
                      PNG, JPG jusqu'à 10MB
                    </p>
                    <input type="file" className="hidden" accept="image/*" />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-[#B91C1C] to-[#DC2626] rounded-xl font-semibold shadow-lg shadow-[#B91C1C]/50"
                >
                  Publier le projet
                </motion.button>
              </form>
            </motion.div>
          )}

          {/* Messages Section */}
          {activeSection === "messages" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-3xl font-bold mb-8">Messages</h1>

              <div className="space-y-4">
                {mockMessages.map((message) => (
                  <motion.div
                    key={message.id}
                    whileHover={{ x: 5 }}
                    className="bg-[#0A0F1E] rounded-2xl border border-[#1E3A8A]/20 p-6 cursor-pointer hover:border-[#1E3A8A]/40 transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{message.name}</h3>
                        <p className="text-sm text-[#CBD5E1]">{message.email}</p>
                      </div>
                      <span className="text-sm text-[#CBD5E1]">{message.date}</span>
                    </div>
                    <p className="text-[#CBD5E1] mt-2">{message.preview}</p>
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
