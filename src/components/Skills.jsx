import { motion } from "framer-motion";
import { Monitor, Server, Database, Smartphone, Code, Wrench, Sparkles } from "lucide-react";
import { skills, mainStack } from "../data/portfolio";

const icons = {
  monitor: Monitor,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  code: Code,
  wrench: Wrench,
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

export default function Skills() {
  return (
    <section id="habilidades" className="py-24 relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="text-center mb-12"
        >
          <span className="text-violet-400 text-sm font-semibold tracking-widest uppercase">
            Tecnologías
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">Mis habilidades</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Herramientas y tecnologías con las que he construido aplicaciones web, móviles y
            sistemas empresariales.
          </p>
        </motion.div>

        {/* Main stack */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          variants={fadeUp}
          className="flex flex-wrap items-center justify-center gap-3 mb-14"
        >
          <span className="flex items-center gap-2 text-sm text-slate-400 mr-1">
            <Sparkles size={16} className="text-violet-400" />
            Stack principal:
          </span>
          {mainStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-600/30 to-cyan-600/30 border border-violet-500/40"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, gi) => {
            const Icon = icons[group.icon] ?? Code;
            return (
              <motion.div
                key={group.category}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={gi + 2}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group bg-slate-900/60 border border-slate-800 hover:border-violet-700/60 rounded-2xl p-6 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center text-violet-300 group-hover:text-cyan-300 transition-colors">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-white font-semibold text-lg">{group.category}</h3>
                </div>
                <p className="text-slate-500 text-sm mb-5">{group.description}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-lg text-sm text-slate-300 bg-slate-800/80 border border-slate-700 hover:border-violet-500 hover:text-white transition-colors cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
