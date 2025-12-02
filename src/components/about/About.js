import { Calendar, CheckCircle, Smile, Target } from "lucide-react";
// about.js - All data configuration in one place
export const ABOUT_CONFIG = {
  description: {
    title: "Hi There!",
    intro:
      "Saya adalah seorang Frontend Developer yang passionate dalam menciptakan pengalaman digital yang menarik dan user-friendly.",
    details:
      "Dengan pengalaman 2+ tahun di industri web development, saya fokus pada pembuatan aplikasi yang tidak hanya indah secara visual, tetapi juga performan dan mudah digunakan. Saya percaya bahwa kode yang baik adalah kode yang clean, maintainable, dan scalable.",
  },

  skills: [
    {
      category: "Frontend",
      icon: "Code2",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "HTML5/CSS3",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      category: "Tools & Others",
      icon: "Tool",
      items: [
        "Git & GitHub",
        "Figma",
        "REST API",
        "Responsive Design",
        "UI/UX Principles",
        "Agile/Scrum",
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      category: "Currently Learning",
      icon: "BookOpen",
      items: [
        "Three.js",
        "React Native",
        "Node.js",
        "GraphQL",
        "Golang",
        "Data Science",
      ],
      color: "from-green-500 to-emerald-500",
    },
  ],

  experience: [
    {
      role: "Staff Admin",
      company: "PT Mizushima Metal Works Indonesia",
      period: "2023 - 2024",
      description:
        "Membantu mengorganisir data barang masuk menggunakan Microsoft Excell, dan membantu melengkapi perlengkapan karyawan.",
      achievements: [
        "Meningkatkan produktivitas karyawan",
        "Mempercepat proses input pemasukan barang masuk",
      ],
    },
    {
      role: "Junior Frontend Developer",
      company: "Freelance",
      period: "2024 - 2025",
      description:
        "Mengembangkan fitur-fitur baru antar muka pada aplikasi pendeteksi emosi",
      achievements: [
        "Mempercantik penampilan dan mempermudah pengguna untuk menggunakan aplikasi",
        "Kolaborasi dengan 5+ teams",
      ],
    },
  ],

  stats: [
    { number: "2+", label: "Years Experience", icon: Calendar },
    { number: "20+", label: "Projects Completed", icon: CheckCircle },
    { number: "15+", label: "Happy Clients", icon: Smile },
    { number: "100%", label: "Commitment", icon: Target },
  ],
};
