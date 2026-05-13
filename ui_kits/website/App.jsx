/* App.jsx — top-level page with theme toggle + toast */

const App = () => {
  // Initial theme: localStorage → dark by default (the studio signature)
  const initialTheme = () => {
    const stored = localStorage.getItem("vl-theme");
    if (stored) return stored;
    return "dark";
  };
  const [theme, setTheme] = React.useState(initialTheme);
  const [toast, setToast] = React.useState(null);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vl-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="vl-page">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Projects />
      <Contact onToast={showToast} />
      <Footer />

      {toast && (
        <div className="vl-toast" role="status" aria-live="polite">
          <Icon name="check" size={18} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

window.App = App;
