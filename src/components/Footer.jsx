import { personalInfo } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-sm">
          © 2026{" "}
          <span className="text-slate-500 font-medium">{personalInfo.name}</span>
          . Todos los derechos reservados.
        </p>
        <p className="text-slate-700 text-sm">
          Hecho con React + Tailwind + Framer Motion
        </p>
      </div>
    </footer>
  );
}
