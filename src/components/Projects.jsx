import { motion } from "framer-motion";
import { Code2, ArrowUpRight, Star } from "lucide-react";
import { projects } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

function ProjectCard({ project, i, featured }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={i + 1}
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className={`group relative bg-slate-900/60 border rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-violet-900/20 ${
        featured
          ? "border-violet-700/50 hover:border-violet-500/70 md:col-span-2"
          : "border-slate-800 hover:border-slate-600"
      }`}
    >
      {/* Gradient header */}
      <div
        className={`bg-gradient-to-br ${project.color} relative overflow-hidden ${
          featured ? "h-36" : "h-28"
        }`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="text-xs font-bold text-white/80 uppercase tracking-widest bg-black/20 px-2 py-1 rounded-md">
            {project.type}
          </span>
          {featured && (
            <span className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-amber-900/40 border border-amber-500/30 px-2 py-1 rounded-md">
              <Star size={11} fill="currentColor" />
              Proyecto actual
            </span>
          )}
        </div>
        <div className="absolute bottom-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
          <Code2 size={featured ? 64 : 48} className="text-white" />
        </div>
      </div>

      <div className={`p-6 ${featured ? "md:flex md:gap-8" : ""}`}>
        <div className={featured ? "md:flex-1" : ""}>
          <div className="flex items-start justify-between mb-3">
            <h3
              className={`text-white font-bold leading-tight group-hover:text-violet-300 transition-colors ${
                featured ? "text-2xl" : "text-xl"
              }`}
            >
              {project.title}
            </h3>
            <ArrowUpRight
              size={18}
              className="text-slate-600 group-hover:text-violet-400 transition-colors shrink-0 mt-1"
            />
          </div>

          <p className="text-slate-400 text-sm leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights — columna derecha en featured */}
        <div className={featured ? "md:w-56 mt-5 md:mt-0 md:border-l md:border-slate-800 md:pl-8" : "mt-5"}>
          <p className="text-xs text-slate-600 uppercase tracking-wider font-semibold mb-3">
            Características
          </p>
          <div className="flex flex-col gap-2">
            {project.highlights.map((h) => (
              <span
                key={h}
                className="flex items-center gap-2 text-sm text-slate-400"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="proyectos" className="py-24 relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
            Portafolio
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Proyectos destacados
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm">
            Proyectos académicos, laborales y freelance que demuestran mis habilidades técnicas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Featured primero, ancho completo */}
          {featured.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i} featured />
          ))}

          {/* Resto en grid de 2 */}
          {rest.map((p, i) => (
            <ProjectCard key={p.title} project={p} i={i + featured.length} featured={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
