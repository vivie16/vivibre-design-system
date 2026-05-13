/* Hero.jsx — display heading + glass code card */

const Hero = () => {
  return (
    <section className="vl-hero" data-screen-label="Hero">
      <div className="vl-container vl-hero-grid">
        <div>
          <span className="vl-hero-eyebrow">
            <Icon name="sparkles" size={14} />
            studio créatif · Paris ↔ Asie
          </span>
          <h1>
            Je conçois des outils numériques{" "}
            <span className="accent">qui ne se mettent pas en travers du chemin.</span>
          </h1>
          <p className="lede">
            Studio créatif, exploratrice, voyageuse — je code entre la
            Charente et l'Asie. Applications web, sites internet, petits
            outils du quotidien. Tout est pensé pour être lisible,
            accessible, et rapide — d'abord pour moi (dyslexique), ensuite
            pour vous.
          </p>
          <div className="vl-hero-ctas">
            <a href="#projets" className="vl-btn vl-btn-primary">
              Voir les projets
              <Icon name="arrow" size={16} />
            </a>
            <a href="#contact" className="vl-btn vl-btn-secondary">
              Démarrer un projet
            </a>
          </div>

          <div className="vl-hero-meta">
            <div className="item">
              <span className="num">2</span>
              <span className="lbl">projets en cours</span>
            </div>
            <div className="item">
              <span className="num">AA+</span>
              <span className="lbl">contraste minimum</span>
            </div>
            <div className="item">
              <span className="num">∞</span>
              <span className="lbl">curiosités en stock</span>
            </div>
          </div>
        </div>

        <aside className="vl-hero-card" aria-label="Aperçu code">
          <div className="vl-hero-card-bar">
            <span className="d" style={{background: "#FF5F57"}}></span>
            <span className="d" style={{background: "#FEBC2E"}}></span>
            <span className="d" style={{background: "#28C840"}}></span>
            <span style={{marginLeft: 10, font: "500 12px/1 var(--vl-font-mono)", color: "var(--vl-fg-subtle)"}}>vivibre.config.ts</span>
          </div>
          <pre dangerouslySetInnerHTML={{__html:
`<span class="c-comment">// vivibre.com — accessibility by default</span>
<span class="c-key">export default</span> {
  <span class="c-key">studio</span>: <span class="c-str">'VivieLibre'</span>,
  <span class="c-key">font</span>:   <span class="c-str">'Lexend'</span>, <span class="c-comment">// dyslexia-friendly</span>
  <span class="c-key">theme</span>:  <span class="c-str">'auto'</span>, <span class="c-comment">// light + dark</span>
  <span class="c-key">contrast</span>: <span class="c-str">'AA+'</span>,
  <span class="c-key">motion</span>:   <span class="c-str">'gentle'</span>, <span class="c-comment">// reduced-motion respecté</span>
  <span class="c-key">tapTarget</span>: <span class="c-num">44</span>,    <span class="c-comment">// px minimum</span>
};`}} />
        </aside>
      </div>
    </section>
  );
};

window.Hero = Hero;
