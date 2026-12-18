import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Code2,
  GraduationCap,
  Layers3,
  Search,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    name: "MMI TCG",
    description: "Le jeu de cartes de la promo.",
    category: "Jeu",
    icon: Layers3,
    url: "#",
    status: "Bientôt",
  },
  {
    name: "MMI Révisions",
    description: "Pour réviser les cours sans s'endormir.",
    category: "Révisions",
    icon: BookOpen,
    url: "#",
    status: "Bientôt",
  },
  {
    name: "MMI Cours",
    description: "Les ressources et supports de cours au même endroit.",
    category: "Études",
    icon: GraduationCap,
    url: "#",
    status: "Bientôt",
  },
  {
    name: "Nouveau projet",
    description: "Un nouvel outil créé par la promo.",
    category: "Outil",
    icon: Code2,
    url: "#",
    status: "À venir",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="MMI Hub, accueil">
          <span className="brand-mark">M</span>
          <span className="brand-name">MMI<span>HUB</span></span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          <a href="#projets">Les projets</a>
          <a href="#apropos">À propos</a>
        </nav>
        <a className="topbar-cta" href="#projets">Explorer <ArrowUpRight size={16} /></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> LE PORTAIL DE TA PROMO</div>
          <h1>Tous tes outils.<br /><span>Un seul endroit.</span></h1>
          <p>
            Les sites, projets et outils créés par les étudiants MMI,
            réunis dans un seul hub. Plus besoin de chercher les liens partout.
          </p>
          <a className="primary-button" href="#projets">Voir les projets <ArrowDown size={17} /></a>
          <div className="hero-note"><Sparkles size={15} /> Fait par la promo, pour la promo.</div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-card card-back"><span className="mini-mark">M</span><span>LES PROJETS MMI</span></div>
          <div className="visual-card card-front">
            <div className="visual-card-top"><span className="visual-dot" /><span>MMI HUB / 001</span></div>
            <div className="visual-big">MMI<span>.</span></div>
            <div className="visual-card-bottom"><span>UN HUB.</span><span>PLEIN D&apos;IDÉES.</span></div>
          </div>
          <span className="visual-plus plus-one">+</span>
          <span className="visual-plus plus-two">✳</span>
        </div>
      </section>

      <section className="projects-section" id="projets">
        <div className="section-heading">
          <div>
            <div className="eyebrow">LE RÉPERTOIRE</div>
            <h2>Les projets <span>de la promo.</span></h2>
            <p>Tout ce qui peut te servir, t&apos;aider ou simplement t&apos;amuser.</p>
          </div>
          <div className="project-count"><strong>0{projects.length}</strong><span>PROJETS<br />RÉFÉRENCÉS</span></div>
        </div>

        <div className="search-bar">
          <Search size={18} />
          <span>Les projets de la promo</span>
          <kbd>MMI HUB</kbd>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <a className="project-card" href={project.url} key={project.name}>
                <div className="project-card-top">
                  <div className="project-icon"><Icon size={22} strokeWidth={1.8} /></div>
                  <span className="project-index">0{index + 1}</span>
                </div>
                <div className="project-info">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-card-bottom">
                  <span className="project-status"><i />{project.status}</span>
                  <span className="project-arrow"><ArrowUpRight size={18} /></span>
                </div>
              </a>
            );
          })}
        </div>
        <p className="add-hint">D&apos;autres projets arrivent bientôt. <span>Le hub évolue avec la promo.</span></p>
      </section>

      <section className="about-strip" id="apropos">
        <div className="about-symbol">M<span>.</span></div>
        <div>
          <div className="eyebrow">MMI HUB, C&apos;EST QUOI ?</div>
          <h2>Un point d&apos;entrée.<br />Des dizaines d&apos;idées.</h2>
        </div>
        <p>
          Un portail commun pour retrouver facilement les créations de notre promo.
          Développé simplement, enrichi au fil des projets.
        </p>
      </section>

      <footer>
        <a className="brand footer-brand" href="#"><span className="brand-mark">M</span><span className="brand-name">MMI<span>HUB</span></span></a>
        <span>Créé par les étudiants MMI.</span>
        <span>© {new Date().getFullYear()} · Tous les projets au même endroit.</span>
      </footer>
    </main>
  );
}
