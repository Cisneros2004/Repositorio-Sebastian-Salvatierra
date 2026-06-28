import { motion } from "framer-motion";
import { Mail, Phone, ArrowDown, Download } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import Particles from "./Particles";
import profileImg from "../assets/perfil.png";

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socials = [
  { href: (i) => i.linkedin, icon: <LinkedinIcon />, label: "LinkedIn" },
  { href: (i) => `mailto:${i.email}`, icon: <Mail size={17} />, label: "Email" },
  { href: (i) => `tel:${i.phone}`, icon: <Phone size={17} />, label: "Teléfono" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <Particles />

      {/* Glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-violet-700/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-700/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left: text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-violet-900/40 border border-violet-700/50 rounded-full text-violet-300 text-sm mb-6"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Disponible para trabajar
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold text-white mb-3 leading-tight"
            >
              Hola, soy{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
                Sebastian
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl font-semibold text-slate-300 mb-3"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-500 mb-8 leading-relaxed max-w-lg"
            >
              {personalInfo.bio.slice(0, 160)}...
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <a
                href="#proyectos"
                className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all hover:shadow-xl hover:shadow-violet-500/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                Ver proyectos
              </a>
              <a
                href="/CV_Sebastian_Salvatierra.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-violet-600 text-slate-300 hover:text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5"
              >
                <Download size={16} />
                Descargar CV
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex items-center gap-3"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href(personalInfo)}
                  target={s.label === "LinkedIn" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={s.label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800/80 hover:bg-violet-700 border border-slate-700/80 hover:border-violet-500 text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
                >
                  {s.icon}
                </a>
              ))}
              <div className="h-px w-8 bg-slate-700" />
              <span className="text-slate-600 text-sm">{personalInfo.location}</span>
            </motion.div>
          </div>

          {/* Right: avatar card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative">
              {/* Outer ring */}
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 p-0.5 shadow-2xl shadow-violet-500/30">
                <div className="w-full h-full rounded-full bg-[#0f0f1a] flex items-center justify-center overflow-hidden">
                  {/* Avatar placeholder — reemplaza este div con tu <img> cuando tengas la foto */}
                    <img
                    src={profileImg}
                    alt="Sebastian Salvatierra"
                    className="w-full h-full object-cover" style={{ objectPosition: "center 90%"}}
                  />
                </div>
              </div>

              {/* Floating badge: React */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-3 -right-4 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 shadow-xl"
              >
                <span className="text-sm font-semibold text-white">⚛️ React</span>
              </motion.div>

              {/* Floating badge: Node */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="absolute -bottom-3 -left-4 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 shadow-xl"
              >
                <span className="text-sm font-semibold text-white">🟢 Node.js</span>
              </motion.div>

              {/* Floating badge: Flutter */}
              <motion.div
                animate={{ y: [-3, 5, -3] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-1/2 -right-12 -translate-y-1/2 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 shadow-xl"
              >
                <span className="text-sm font-semibold text-white">💙 Flutter</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#sobre-mi"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-violet-400 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={15} />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
