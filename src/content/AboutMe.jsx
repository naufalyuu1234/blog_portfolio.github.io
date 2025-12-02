import React from "react";
import { User } from "lucide-react";
import { ABOUT_CONFIG } from "../components/about/About";
import SectionHeader from "../components/utility/SectionHeader";
// import StatsGrid from "../components/about/StatsGrid"; // Kita tidak pakai ini disini agar lebih fleksibel
import SkillsSection from "../components/about/SkillsSection";
import ExperienceSection from "../components/about/ExperienceSection";
import CTASection from "../components/utility/CTASection";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const AboutMe = () => {
  const { description, skills, experience, stats } = ABOUT_CONFIG;

  // --- ANIMATION VARIANTS ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 20 },
    },
  };

  return (
    <section
      id="about"
      className="relative py-24 px-4 bg-gray-50/50 overflow-hidden "
    >
      {/* Decorative Blobs */}
      <motion.div
        className="absolute -top-16 -left-16 w-72 h-72 bg-purple-200/50 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -z-10"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "mirror",
          delay: 2,
        }}
      />

      <div className="container mx-auto max-w-6xl relative">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <SectionHeader
            icon={User}
            title="About Me"
            subtitle="Mengenal lebih jauh tentang saya dan perjalanan karir saya."
            align="center"
            className="mb-12"
          />
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 lg:p-12 border border-gray-200/50"
        >
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Left Side: Description (2/3 width) */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-6">
                {description.title}
              </h3>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
                <p>{description.intro}</p>
                <p>{description.details}</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="lg:col-span-1">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100/50">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                  Key Metrics
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={`stat-${idx}`}
                      className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center transition-transform hover:-translate-y-1 duration-300"
                    >
                      {/* Icon Kecil */}
                      {stat.icon && (
                        <div className="mb-2 text-blue-500 bg-blue-50 p-2 rounded-lg">
                          <stat.icon className="w-5 h-5" />
                        </div>
                      )}

                      {/* Angka */}
                      <div className="text-2xl font-bold text-gray-800">
                        {stat.number}
                      </div>

                      {/* Label Kecil */}
                      <div className="text-xs font-medium text-gray-500 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Skills & Experience */}
        <div className="mt-20 space-y-20">
          <SkillsSection skills={skills} />
          <div className="w-full h-px bg-gray-200" />
          <ExperienceSection experiences={experience} />
        </div>

        {/* CTA */}
        <div className="mt-20">
          <CTASection />
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
