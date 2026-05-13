/* About.jsx — "Mon parcours" personal section */

const About = () => {
  return (
    <section className="vl-section" id="studio" data-screen-label="About">
      <div className="vl-container vl-about">
        <div className="vl-about-photo" aria-hidden="true">
          <div style={{textAlign: "center", padding: "24px", lineHeight: 1.6}}>
            <div style={{fontSize: "44px", marginBottom: "8px"}}>👋</div>
            <div>portrait · à venir<br/><span style={{opacity: 0.65}}>(image-slot)</span></div>
          </div>
        </div>
        <div>
          <h2>Le studio, c'est moi. Une seule personne, beaucoup de curiosité.</h2>
          <p>
            <strong>Je m'appelle Virginie</strong> et je code depuis assez longtemps pour
            avoir vu passer Flash, jQuery, et trois refontes complètes de CSS.
            Je vis entre la Charente et l'Asie du Sud-Est, j'aime les claviers
            qui répondent vite, et je pense que la beauté d'une interface se
            mesure d'abord à sa lisibilité.
          </p>
          <p>
            Je suis <strong>dyslexique</strong>. C'est pour ça que mes outils
            utilisent Lexend, des tailles de texte généreuses, du contraste
            tenu, et des raccourcis clavier partout. Ce qui me sert me sert
            aussi à servir les autres — c'est tout l'intérêt.
          </p>
          <div className="vl-about-chips">
            <span className="vl-tag primary">🇫🇷 Charente</span>
            <span className="vl-tag green">🌏 Asie SE</span>
            <span className="vl-tag gold">⌨️ Vim user</span>
            <span className="vl-tag">React · Tailwind · TS</span>
            <span className="vl-tag">A11y first</span>
          </div>
        </div>
      </div>
    </section>
  );
};

window.About = About;
