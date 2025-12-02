import React from 'react';
import { Github, Linkedin, Instagram } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

// --- CONFIGURATION ---
const PROFILE_DATA = {
  name: "Naufal",
  role: "Frontend Developer",
  bio: "Passionate developer dengan pengalaman 2 tahun dalam membangun aplikasi web modern. Spesialis di React, JavaScript, dan UI/UX design.",
  image: "/profile.jpeg", // Pastikan path image benar
  social: [
    { name: "GitHub", url: "#", icon: Github },
    { name: "LinkedIn", url: "#", icon: Linkedin },
    { name: "Instagram", url: "#", icon: Instagram },
  ],
};

// --- ANIMATION VARIANTS ---
// 1. Container untuk mengatur urutan muncul (Stagger)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Jeda 0.15s antar elemen
      delayChildren: 0.2,
    },
  },
};

// 2. Animasi untuk setiap item teks (muncul dari bawah)
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 50, damping: 20 } 
  },
};

// 3. Animasi khusus untuk gambar (Pop up + Rotate sedikit)
const imageVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -5 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0,
    transition: { duration: 0.8, type: "spring", bounce: 0.4 }
  },
};

// --- COMPONENTS ---

// Reusable Motion Button
const Button = ({ children, href, variant = "primary", className = "" }) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium inline-block cursor-pointer";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30",
    outline: "border-2 border-blue-600 text-blue-600 bg-transparent",
  };

  return (
    <motion.a
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05, y: -2 }} // Efek hover framer
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
};

// Social Link dengan Hover Effect
const SocialLink = ({ name, url, icon: Icon }) => (
  <motion.a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
    whileHover={{ scale: 1.1, color: "#2563EB" }}
  >
    {Icon && <Icon className="w-5 h-5" />}
    <span className="hidden sm:inline">{name}</span>
  </motion.a>
);

// --- MAIN COMPONENT ---
export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-4 py-20 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* --- LEFT SIDE: CONTENT --- */}
          {/* Gunakan motion.div sebagai container text */}
          <motion.div 
            className="w-full lg:w-1/2 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Greeting Badge */}
            <motion.div variants={itemVariants} className="inline-block mb-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Hey, I'm{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {PROFILE_DATA.name}
              </span>
            </motion.h1>

            {/* Role */}
            <motion.h2 variants={itemVariants} className="text-xl md:text-2xl text-gray-600 mb-6 font-medium">
              {PROFILE_DATA.role}
            </motion.h2>

            {/* Bio */}
            <motion.p variants={itemVariants} className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {PROFILE_DATA.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-8 justify-center lg:justify-start">
              <Button href="#projects" variant="primary">
                Lihat Project Saya
              </Button>
              <Button href="#contact" variant="outline">
                Hubungi Saya
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-6 justify-center lg:justify-start items-center">
              <span className="text-gray-500 text-sm font-medium hidden sm:block">
                Connect with me:
              </span>
              {PROFILE_DATA.social.map((social) => (
                <SocialLink key={social.name} {...social} />
              ))}
            </motion.div>
          </motion.div>

          {/* --- RIGHT SIDE: IMAGE --- */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={imageVariants} // Animasi khusus gambar
          >
            <div className="relative group w-full max-w-md">
              {/* Main Image Container */}
              <div className="relative aspect-square z-10 overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={PROFILE_DATA.image}
                  alt={PROFILE_DATA.name}
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-110"
                />
                {/* Overlay saat hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Decorative Elements (Animated) */}
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/30 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div 
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-400/30 rounded-full blur-3xl"
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              />
              
              {/* Frame Border */}
              <div className="absolute top-5 left-5 w-full h-full border-2 border-blue-500/20 rounded-3xl -z-10" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}