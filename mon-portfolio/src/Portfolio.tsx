import { useState } from "react";

const PROFILE = {
  name: "Manon Sobczyk",
  title: "Conceptrice-rédactrice freelance — Communication & Médiation culturelle",
  location: "Île-de-France",
  email: "manon.sobczyk@live.fr",
  phone: "+33 6 15 33 90 92",
  linkedin: "https://sh1.sendinblue.com/afhx1hqgslpfe.html?t=1687256789",
  summary:
    "Je crée des contenus qui donnent du sens aux projets : articles, newsletters, supports print et recommandations culturelles. Mon objectif : rendre l’information claire, engageante et inspirante.",
};

const SKILLS = [
  "Rédaction & storytelling",
  "Interviews & articles",
  "Newsletters",
  "Réseaux sociaux",
  "Création print",
  "Mise en page (InDesign, Canva)",
  "Communication interne",
];

const SERVICES = [
  { title: "Rédaction & storytelling", desc: "Articles, interviews, newsletters et dossiers." },
  { title: "Création print", desc: "Affiches, flyers, plaquettes, journaux municipaux." },
  { title: "Stratégie éditoriale", desc: "Structuration et diffusion de messages adaptés aux publics." },
];

const PROJECTS = [
  { title: "Newsletter — Chœur à l’ouvrage", desc: "Conception éditoriale et interviews." },
  { title: "Articles & fiches projets", desc: "Valorisation des initiatives culturelles." },
  { title: "Communication territoriale — Print", desc: "Affiches, flyers, journaux municipaux." },
  { title: "Communication territoriale — Web", desc: "Articles et réseaux sociaux." },
  { title: "Médiathèque — Coups de cœur", desc: "Recommandations de lectures." },
];

export default function Portfolio() {
  const [active, setActive] = useState("about");

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="font-bold">{PROFILE.name}</h1>
          <nav className="flex gap-4 text-sm">
            <a href="#skills">Compétences</a>
            <a href="#services">Services</a>
            <a href="#projects">Projets</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="about" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-2">{PROFILE.title}</h2>
        <p className="mb-4">{PROFILE.summary}</p>
        <p className="text-sm text-slate-600">📍 {PROFILE.location}</p>
        <p className="text-sm text-slate-600">📧 {PROFILE.email}</p>
        <p className="text-sm text-slate-600">📱 {PROFILE.phone}</p>
      </section>

      <section id="skills" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Compétences clés</h2>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((s, i) => (
            <span key={i} className="px-3 py-1 text-sm bg-slate-100 rounded-full">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Services proposés</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => (
            <div key={i} className="p-4 border rounded-lg hover:shadow-md">
              <h3 className="font-medium mb-1">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Projets sélectionnés</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {PROJECTS.map((p, i) => (
            <div key={i} className="p-4 border rounded-lg hover:shadow-md">
              <h3 className="font-medium">{p.title}</h3>
              <p className="text-sm text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Contact</h2>
        <p className="text-sm text-slate-600">📧 {PROFILE.email}</p>
        <p className="text-sm text-slate-600">📱 {PROFILE.phone}</p>
        <a className="text-blue-600 hover:underline text-sm" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </section>

      <footer className="text-center text-xs text-slate-500 py-6">
        © {new Date().getFullYear()} {PROFILE.name} — Portfolio
      </footer>
    </div>
  );
}