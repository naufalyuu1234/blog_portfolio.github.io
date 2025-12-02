export const PROJECT_CATEGORIES = ["All", "Web App"];

export const PROJECTS = [
  {
    id: 1,
    title: "Sistem Informasi Akademik",
    category: "Web App",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    description:
      "Platform manajemen akademik kampus yang mencakup modul pendaftaran mahasiswa baru, pengelolaan nilai (KHS/KRS), dan penjadwalan kuliah secara otomatis.",
    techStack: ["Laravel", "MySQL", "Bootstrap", "jQuery"],
    links: {
      demo: "https://demo.siakad-example.com",
      repo: "https://github.com/username/siakad-project",
    },
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Dashboard",
    category: "Web App",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    description:
      "Dashboard admin responsif untuk memantau penjualan harian, manajemen inventaris stok barang, dan analisis perilaku konsumen menggunakan grafik interaktif.",
    techStack: ["React", "Tailwind CSS", "Recharts", "Vite"],
    links: {
      demo: "https://shop-dashboard.netlify.app",
      repo: "https://github.com/username/ecommerce-dash",
    },
    featured: true,
  },
  {
    id: 3,
    title: "Travel Booking UI",
    category: "Web App",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    description:
      "Desain antarmuka aplikasi pemesanan tiket pesawat dan hotel dengan fokus pada kemudahan penggunaan (usability) dan estetika modern.",
    techStack: ["Figma", "Prototyping", "Wireframing"],
    links: {
      demo: "https://figma.com/proto/...",
      repo: null,
    },
    featured: false,
  },
  {
    id: 4,
    title: "Movie Discovery App",
    category: "Web App",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    description:
      "Aplikasi pencarian film menggunakan API publik (TMDB). Pengguna bisa melihat rating, trailer, dan menyimpan film ke daftar favorit.",
    techStack: ["React Native", "Redux", "TMDB API"],
    links: {
      demo: null,
      repo: "https://github.com/username/movie-app",
    },
    featured: false,
  },
];
