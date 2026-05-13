/* Header.jsx — sticky glass top nav + theme toggle */

const Header = ({ theme, toggleTheme }) => {
  const [open, setOpen] = React.useState(false);

  const nav = [
    { href: "#studio", label: "Studio", current: true },
    { href: "#projets", label: "Projets" },
    { href: "#carnet", label: "Carnet" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="vl-header" data-screen-label="Header">
      <div className="vl-header-inner">
        <a href="#" className="vl-brand" aria-label="VivieLibre — accueil">
          <span className="vl-wordmark">VivieLibre</span>
        </a>

        <nav className="vl-nav" aria-label="Navigation principale">
          {nav.map(n => (
            <a key={n.href} href={n.href} className={n.current ? "current" : ""}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="vl-header-right">
          <button
            className="vl-theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre"}
            title={theme === "dark" ? "Mode clair" : "Mode sombre"}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
          <a href="#contact" className="vl-btn vl-btn-primary vl-btn-sm" style={{display: "inline-flex"}}>
            Me contacter
            <Icon name="arrow" size={14} />
          </a>
        </div>
      </div>
    </header>
  );
};

window.Header = Header;
