/* Footer.jsx */

const Footer = () => {
  return (
    <footer className="vl-footer" data-screen-label="Footer">
      <div className="vl-container vl-footer-inner">
        <div>
          <div className="vl-brand" style={{marginBottom: 12}}>
            <span className="vl-wordmark">VivieLibre</span>
          </div>
          <p style={{font: "400 14px/1.6 var(--vl-font-sans)", color: "var(--vl-fg-muted)", margin: 0, maxWidth: "32ch"}}>
            Studio créatif personnel de Virginie. Des outils numériques
            lisibles, fiables, et tenus à la main.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#projets">Projets</a></li>
            <li><a href="#carnet">Carnet</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Ailleurs</h4>
          <ul>
            <li><a href="https://github.com/vivie16">GitHub</a></li>
            <li><a href="mailto:hello@vivibre.com">Email</a></li>
            <li><a href="#">Carnet de voyage</a></li>
            <li><a href="#">Mentions légales</a></li>
          </ul>
        </div>
      </div>
      <div className="vl-container">
        <div className="vl-footer-bottom">
          <span>© 2026 VivieLibre · Tous droits réservés</span>
          <span>Made in Charente · with Lexend + ☕</span>
        </div>
      </div>
    </footer>
  );
};

window.Footer = Footer;
