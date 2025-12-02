import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Layers } from "lucide-react";
import SectionHeader from "../components/utility/SectionHeader"; // Pastikan path ini sesuai dengan lokasi SectionHeader Anda
import ProjectCard from "../components/project/ProjectCard";
import { PROJECTS, PROJECT_CATEGORIES } from "../components/project/Data";

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Logic Filtering
  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* 1. Header Section */}
        <SectionHeader
          title="Featured Projects"
          subtitle="Koleksi proyek terbaik yang pernah saya kerjakan dengan berbagai teknologi."
          icon={Layers}
          align="center"
          className="mb-12"
        />

        {/* 2. Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeCategory === category
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200 transform scale-105"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 3. Projects Grid with Animation */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State (Jika tidak ada project di kategori tersebut) */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500">
              Belum ada proyek untuk kategori ini.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
