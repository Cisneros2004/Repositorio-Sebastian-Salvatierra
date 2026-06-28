import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import { personalInfo } from "../data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    const mailto = `mailto:${personalInfo.email}?subject=Contacto desde portafolio - ${encodeURIComponent(form.name)}&body=${encodeURIComponent(`Nombre: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contacto" className="py-24 relative">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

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
            Contacto
          </span>
          <h2 className="text-4xl font-bold text-white mt-2">
            Hablemos
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            ¿Tienes un proyecto en mente o una oportunidad laboral? Escríbeme y
            te respondo pronto.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
            className="space-y-6"
          >
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 text-slate-400 hover:text-violet-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-violet-900/40 border border-violet-800/50 rounded-xl flex items-center justify-center group-hover:bg-violet-700/40 transition-colors">
                  <Mail size={18} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Email</p>
                  <p className="text-sm font-medium">{personalInfo.email}</p>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 text-slate-400 hover:text-violet-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-violet-900/40 border border-violet-800/50 rounded-xl flex items-center justify-center group-hover:bg-violet-700/40 transition-colors">
                  <Phone size={18} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">Teléfono</p>
                  <p className="text-sm font-medium">{personalInfo.phone}</p>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-400 hover:text-violet-400 transition-colors group"
              >
                <div className="w-10 h-10 bg-violet-900/40 border border-violet-800/50 rounded-xl flex items-center justify-center group-hover:bg-violet-700/40 transition-colors">
                  <LinkedinIcon />
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-0.5">LinkedIn</p>
                  <p className="text-sm font-medium">sebastian-salvatierra-cisneros</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">
                Nombre
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                className="w-full bg-slate-900/60 border border-slate-800 focus:border-violet-600 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="tu@email.com"
                className="w-full bg-slate-900/60 border border-slate-800 focus:border-violet-600 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">
                Mensaje
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntame sobre tu proyecto o propuesta..."
                className="w-full bg-slate-900/60 border border-slate-800 focus:border-violet-600 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-violet-500/30"
            >
              {sent ? (
                <>
                  <CheckCircle size={18} />
                  ¡Listo! Abriendo tu email...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Enviar mensaje
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
