import { motion, AnimatePresence } from "motion/react";
import { LayoutGrid, ArrowUpRight, Instagram, Linkedin, Dribbble } from "lucide-react";
import { useState } from "react";

const PROJECTS = [
  {
    id: 1,
    category: "ARCHITECTURE / 2024",
    title: "MONOLITHIC DWELLING",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXnjgv1_dXBZd1kcmKv_uAjMvVYtIJ4r2RXbslv8yVrnaTq4ddK82Yc_D1aHco-GEZZx3aypXesBo9T7VIy8cri8gNb1i8mfYe0ET7MuQTHwJ69Qx2Dz0cNvBNONCWNF3JGa4mVpKMzhbJctcUMH051ZP_81m0lwZLx7BUcoSwWlsoRDU58WLKOFq-y_o-GrE82yJhKQIuLAm0vcE88kNloGUygoVxAE3A77cBfAO6QKiUU930ZuCVeqZSzQJEQJSRnFFjPXQ85hec",
    offset: false,
  },
  {
    id: 2,
    category: "INDUSTRIAL DESIGN / 2023",
    title: "LUMINA SERIES",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpqI4xAOXwOlga1P51UCjmWtNP7_Q3A-X9SOL45bY6vR6s8aVZsKQmFQZI3GdHHSdzwL4MGnalRvTig1PvxL8f3yCu_1iij_EgtFeSyS7jDYq8_wXIM3PEJc12H-72KDDa5a2VSWK2NpdMbNcILg48fI-jiP3Eqf17-4wYeQ65D7sPmprc1tjNKEuGHsDxbiM--3ZEyH5LMEbEYKvkGFJQCrlPX5qLEB64AMwniKju3KaAva9ZESYVsl5joyjFwHfqZNa7Ua5YpQOa",
    offset: true,
  },
  {
    id: 3,
    category: "BRANDING / 2023",
    title: "KINETIC IDENTITY",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeZv5VgX0dsHqzieNyBporGltB4iXy6SE5hK86l3k6N--qG1T5uOChl6H-6K2FMxt6YEplKWG62kqepF1SFjapXCBgageT3oH2ha-NhqIAXYJHMrpiUxGUwZT3F0vgcmw6Nh5VATa91oGv4KN5F_0Cmg4B2II5Q0T9i6UjEAFKuYWlqrEjDpLcqJt_HUl724U3zvU7bV4xLvcQAm50fwFDeVb2-ffjq89jRBPYB6q-mFcR18kr_Ycqjd8-9JdMMRzPWhlZXnQKPM5E",
    offset: false,
  },
  {
    id: 4,
    category: "DIGITAL / 2024",
    title: "FLUID INTERFACE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAupr0YICKLr945f_T577eYZaF_sjsdLUwdymXCuhSNqmM0a86y1vh0MQv5_u00tG7mvcWPqkwwYSHf5H7v-h98Q3ZuUyuNYHbz3-Mt8SYPBR3QRfJPrych4emU6zQOqcPe1GPAoaItmh7EGiNZ-cSka7XNj18ipVLdzZk_7pYBYlv0vnrWAe5CJZwpXuglvIGnwsl2s_N_NEDEVy_Y99R2yyaMYE3y86QAwgpQRgp2-XRHxhRJpVPT077w0QWY_669WtnpseM1ab_9",
    offset: true,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("WORK");

  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center h-24">
          <div className="flex items-center gap-4">
            <LayoutGrid className="w-6 h-6 text-primary" />
            <span className="font-display text-xl font-bold tracking-tighter text-on-surface">PORTFOLIO</span>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            {["WORK", "STUDIO", "CONTACT"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs font-semibold tracking-widest transition-all duration-300 relative py-1 ${
                  activeTab === tab ? "text-primary" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <button className="bg-primary-container text-white px-8 py-3 text-xs font-bold tracking-widest rounded-sm hover:opacity-90 active:scale-95 transition-all">
            HIRE ME
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Hero Section */}
        <section className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] mb-10">
              SELECTED WORK
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              An archive of visual narratives and architectural digital solutions crafted with precision and quiet confidence.
            </p>
          </motion.div>
        </section>

        {/* Project Grid */}
        <section className="pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                className={`project-card group cursor-pointer ${project.offset ? "md:mt-32" : ""}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-container mb-8 border border-transparent group-hover:border-outline-variant transition-colors duration-500 rounded-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image-grayscale w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-primary mb-3 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-semibold leading-tight group-hover:tracking-wide transition-all duration-500">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold max-w-lg leading-tight"
            >
              READY TO START A NEW CHAPTER?
            </motion.h2>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-12 py-6 text-xs font-bold tracking-[0.2em] rounded-sm hover:opacity-90 transition-all"
            >
              LET'S CONNECT
            </motion.button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-24 bg-surface border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="flex flex-col gap-6">
            <span className="font-display text-2xl font-bold tracking-tighter">PORTFOLIO</span>
            <p className="text-sm text-on-surface-variant max-w-xs leading-relaxed">
              Curating professional achievements through an architectural lens of minimalism and precision.
            </p>
            <p className="text-[10px] font-medium tracking-widest text-on-surface-variant opacity-50 uppercase">
              © 2024 QUIET CONFIDENCE. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-24 gap-y-6">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-xs font-bold tracking-widest text-primary hover:underline underline-offset-4 transition-all">WORK</a>
              <a href="#" className="text-xs font-bold tracking-widest text-on-surface-variant hover:text-primary transition-all">STUDIO</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-xs font-bold tracking-widest text-on-surface-variant hover:text-primary transition-all">
                CONTACT
                <span className="block mt-1 font-medium text-[10px] opacity-70">010-4852-0045</span>
              </a>
              <a href="#" className="text-xs font-bold tracking-widest text-on-surface-variant hover:text-primary transition-all">ARCHIVE</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-[10px] font-bold tracking-[0.3em] text-on-surface">FOLLOW</span>
            <div className="flex gap-6">
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all"><Instagram size={20} /></a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all"><Linkedin size={20} /></a>
              <a href="#" className="text-on-surface-variant hover:text-primary transition-all"><Dribbble size={20} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
