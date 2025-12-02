import React from "react";
import {
  Code2,
  Layout,
  Server,
  Wrench,
  Database,
  Terminal,
} from "lucide-react";

// 1. Helper untuk memilih ikon berdasarkan nama kategori (Opsional, bisa disesuaikan)
const getCategoryIcon = (categoryName) => {
  const lowerName = categoryName.toLowerCase();
  if (lowerName.includes("front"))
    return <Layout className="w-5 h-5 text-blue-600" />;
  if (lowerName.includes("back"))
    return <Server className="w-5 h-5 text-purple-600" />;
  if (lowerName.includes("database"))
    return <Database className="w-5 h-5 text-emerald-600" />;
  if (lowerName.includes("tool") || lowerName.includes("devops"))
    return <Wrench className="w-5 h-5 text-orange-600" />;
  return <Terminal className="w-5 h-5 text-gray-600" />;
};

// 2. Komponen Badge Skill (Lebih minimalis & modern)
const SkillBadge = ({ skill }) => (
  <span className="px-3 py-1.5 bg-gray-50 text-gray-600 border border-gray-200 rounded-lg text-sm font-medium hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 cursor-default shadow-sm hover:shadow">
    {skill}
  </span>
);

// 3. Komponen Card Kategori
const SkillCategory = ({ category, items }) => (
  <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
    <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-50">
      <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
        {getCategoryIcon(category)}
      </div>
      <h4 className="font-bold text-lg text-gray-800">{category}</h4>
    </div>

    <div className="flex flex-wrap gap-2.5">
      {items.map((skill, idx) => (
        <SkillBadge key={`skill-${idx}`} skill={skill} />
      ))}
    </div>
  </div>
);

// 4. Section Utama
const SkillsSection = ({ skills }) => (
  <section className="py-8 mb-16">
    {/* Header Section */}
    <div className="flex items-center gap-4 mb-10">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 transform rotate-3">
        <Code2 className="w-6 h-6 text-white" />
      </div>
      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
          Tech Stack & Skills
        </h3>
        <p className="text-gray-500 text-sm mt-1">
          Teknologi yang saya gunakan untuk membangun proyek.
        </p>
      </div>
    </div>

    {/* Grid Layout */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skillGroup, idx) => (
        <SkillCategory
          key={`skill-category-${idx}`}
          category={skillGroup.category}
          items={skillGroup.items}
        />
      ))}
    </div>
  </section>
);

export default SkillsSection;
