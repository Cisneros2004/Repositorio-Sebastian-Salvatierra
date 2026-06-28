import { motion } from "framer-motion";
import { Calendar, Building2 } from "lucide-react";
import { experience } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 relative">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />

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
            Trayectoria
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Experiencia laboral
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600 via-slate-700 to-transparent" />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.company}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i + 1}
                variants={fadeUp}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot on timeline */}
                <div
                  className={`absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-r ${item.color} ring-4 ring-[#0a0a0f] z-10`}
                />

                {/* Card */}
                <div
                  className={`md:w-[calc(50%-2rem)] ml-14 md:ml-0 ${
                    i % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  }`}
                >
                  <div className="bg-slate-900/70 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-colors">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <div>
                        <span
                          className={`inline-block text-xs font-semibold px-2 py-1 rounded-md bg-gradient-to-r ${item.color} text-white mb-2`}
                        >
                          {item.type}
                        </span>
                        <h3 className="text-white font-bold text-lg leading-tight">
                          {item.company}
                        </h3>
                        <p className="text-violet-400 font-medium text-sm">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                      <Calendar size={13} />
                      <span>{item.period}</span>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 bg-slate-800 border border-slate-700 text-slate-400 rounded-lg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
