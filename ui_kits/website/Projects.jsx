/* Projects.jsx — filterable project grid */

const PROJECTS = [
  {
    id: "asiabuzz",
    title: "AsiaBuzz Studio",
    blurb: "Outil de production de vidéos K-pop · TikTok et YouTube Shorts. Génération assistée, montage rapide, exports calibrés pour chaque plateforme.",
    type: "outil",
    typeLabel: "Outil · En cours",
    year: "2026",
    tags: [{label:"Vidéo",cls:"primary"},{label:"TikTok",cls:""},{label:"YouTube",cls:""},{label:"K-pop",cls:"gold"}],
    glyph: "Ab",
    grad: "linear-gradient(135deg, #F59E0B, #EF4444)",
  },
  {
    id: "vivielibre",
    title: "Vivie Libre",
    blurb: "Application de gestion de budget personnelle, basée sur la méthode des enveloppes. Suivi mensuel, objectifs d'épargne, export Excel.",
    type: "app",
    typeLabel: "App · Live",
    year: "2026",
    tags: [{label:"React",cls:"primary"},{label:"Budget",cls:""},{label:"Open source",cls:"green"}],
    glyph: "Vl",
    grad: "linear-gradient(135deg, #7A9B76, #C77D68)",
  },
  {
    id: "soon-1",
    title: "Prochain projet",
    blurb: "Un petit outil du quotidien — je gribouille les premiers écrans. Plus de détails très bientôt.",
    type: "soon",
    typeLabel: "À venir · 2026",
    year: "—",
    tags: [{label:"WIP",cls:"gold"}],
    glyph: "•",
    grad: "linear-gradient(135deg, #38BDF8, #34D399)",
    placeholder: true,
  },
];

const FILTERS = [
  { id: "all",   label: "Tous" },
  { id: "app",   label: "Applications" },
  { id: "outil", label: "Outils" },
  { id: "soon",  label: "À venir" },
];

const Projects = () => {
  const [filter, setFilter] = React.useState("all");
  const list = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.type === filter);

  return (
    <section className="vl-section" id="projets" data-screen-label="Projets">
      <div className="vl-container">
        <div className="vl-section-header">
          <div>
            <h2>Mes projets — ceux qui tournent.</h2>
            <p>Une sélection des outils que je code et que j'utilise. Pas de slideware, pas de promesses : chaque carte mène à quelque chose qui marche.</p>
          </div>
          <div className="vl-filter" role="tablist" aria-label="Filtrer les projets">
            {FILTERS.map(f => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={filter === f.id ? "active" : ""}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="vl-projects-grid">
          {list.map(p => (
            <a key={p.id} className="vl-project" href="#" aria-label={`Voir le projet ${p.title}`}>
              <div className="vl-project-cover" style={{background: p.grad}}>
                <span className="glyph">{p.glyph}</span>
              </div>
              <div className="vl-project-meta">
                <span>{p.typeLabel}</span>
                <span>·</span>
                <span>{p.year}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
              <div className="vl-project-tags">
                {p.tags.map(t => (
                  <span key={t.label} className={`vl-tag ${t.cls}`}>{t.label}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Projects = Projects;
