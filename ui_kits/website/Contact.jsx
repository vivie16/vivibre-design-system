/* Contact.jsx — contact CTA with working client-side form */

const Contact = ({ onToast }) => {
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Votre prénom svp";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Adresse email invalide";
    if (form.message.trim().length < 10) e.message = "Quelques mots de plus ?";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    onToast && onToast("Message envoyé. Je réponds sous 48 h ouvrées.");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="vl-section" id="contact" data-screen-label="Contact">
      <div className="vl-container">
        <div className="vl-contact-card">
          <div>
            <h2>Un projet en tête ?<br/>Écrivez-moi.</h2>
            <p>
              Je travaille sur 3 projets clients par an, max. Si le vôtre
              parle de lisibilité, d'accessibilité, ou d'un outil
              spécifique qu'on ne trouve pas tout fait — je suis sans doute
              la bonne personne.
            </p>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:16}}>
              <a href="mailto:hello@vivibre.com" style={{display:"inline-flex",alignItems:"center",gap:10,color:"var(--vl-fg)",fontWeight:500}}>
                <Icon name="mail" size={18} />
                hello@vivibre.com
              </a>
              <a href="https://github.com/vivie16" style={{display:"inline-flex",alignItems:"center",gap:10,color:"var(--vl-fg-muted)"}}>
                <Icon name="github" size={18} />
                github.com/vivie16
              </a>
            </div>
          </div>

          <form className="vl-form" onSubmit={submit} noValidate>
            <div className="vl-field">
              <label htmlFor="cf-name">Votre prénom</label>
              <input id="cf-name" className="vl-input" type="text" value={form.name}
                     onChange={update("name")} placeholder="Camille" required />
              {errors.name && <div className="err">{errors.name}</div>}
            </div>
            <div className="vl-field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" className="vl-input" type="email" value={form.email}
                     onChange={update("email")} placeholder="vous@exemple.fr" required />
              {errors.email && <div className="err">{errors.email}</div>}
            </div>
            <div className="vl-field">
              <label htmlFor="cf-msg">Votre message</label>
              <textarea id="cf-msg" className="vl-textarea" value={form.message}
                        onChange={update("message")}
                        placeholder="Parlez-moi de votre idée, même brute…" rows={4} required />
              {errors.message && <div className="err">{errors.message}</div>}
            </div>
            <button type="submit" className="vl-btn vl-btn-primary" disabled={submitted}>
              {submitted ? <><Icon name="check" size={16}/> Envoyé</> : <>Envoyer <Icon name="arrow" size={16}/></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

window.Contact = Contact;
