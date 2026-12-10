import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Languages, Briefcase } from "lucide-react";
import { personalInfo } from "../data/portfolio";

function useCountUp(target, duration = 1500, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return value;
}

function StatCard({ value, suffix, label, delay }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(value, 1200, visible);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="bg-slate-900/60 border border-slate-800 hover:border-violet-700/50 rounded-2xl p-6 text-center transition-colors group"
    >
      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 mb-2 tabular-nums">
        {count}{suffix}
      </div>
      <div className="text-slate-500 text-sm">{label}</div>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 relative">
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />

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
            Sobre mí
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">Quién soy</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center mb-16">
          {/* Text */}
          <div className="space-y-6">
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="text-slate-400 text-lg leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="space-y-3 pt-2"
            >
              {[
                { icon: <MapPin size={15} />, text: personalInfo.location },
                { icon: <GraduationCap size={15} />, text: "TECSUP — Diseño y Desarrollo de Software (2022–2024)" },
                { icon: <GraduationCap size={15} />, text: "Universidad Continental — Experto en Microsoft Office Profesional (2024)" },
                { icon: <Languages size={15} />, text: "Español nativo · Inglés intermedio · Italiano intermedio (en estudio)" },
                { icon: <Briefcase size={15} />, text: "Disponible para trabajo presencial o remoto" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-slate-400">
                  <span className="text-violet-400 mt-0.5 shrink-0">{icon}</span>
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <StatCard value={2}  suffix="+" label="Años de experiencia"  delay={0.1} />
            <StatCard value={8}  suffix="+" label="Proyectos completados" delay={0.2} />
            <StatCard value={15} suffix="+" label="Tecnologías"           delay={0.3} />
            <StatCard value={4}  suffix=""  label="Empresas"              delay={0.4} />
          </div>
        </div>
      </div>
    </section>
  );
}
