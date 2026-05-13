/* Primitives.jsx — shared SVG icons + tiny helpers
   Exported to window for cross-script sharing. */

// Tiny Lucide-style inline icons (1.75 stroke). Using inline so the
// prototype is fully offline-capable and respects accessibility.

const Icon = ({ name, size = 18, className = "icon" }) => {
  const stroke = {
    fill: "none", stroke: "currentColor", strokeWidth: 1.75,
    strokeLinecap: "round", strokeLinejoin: "round",
  };
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" {...stroke}/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" {...stroke}/></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" {...stroke}/>,
    arrow: <><path d="M5 12h14" {...stroke}/><path d="M13 6l6 6-6 6" {...stroke}/></>,
    sparkles: <path d="M12 2 L13.5 8.5 L20 10 L13.5 11.5 L12 18 L10.5 11.5 L4 10 L10.5 8.5 Z M19 3 L19.5 5 L21.5 5.5 L19.5 6 L19 8 L18.5 6 L16.5 5.5 L18.5 5 Z" {...stroke}/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" {...stroke}/><path d="M3 7l9 6 9-6" {...stroke}/></>,
    code: <><polyline points="16 18 22 12 16 6" {...stroke}/><polyline points="8 6 2 12 8 18" {...stroke}/></>,
    globe: <><circle cx="12" cy="12" r="9" {...stroke}/><path d="M3 12 H21" {...stroke}/><path d="M12 3 a13 13 0 0 1 0 18 a13 13 0 0 1 0 -18" {...stroke}/></>,
    pen: <><path d="M12 19l7-7 3 3-7 7-3-3z" {...stroke}/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" {...stroke}/><circle cx="6" cy="6" r="2" {...stroke}/></>,
    check: <path d="M20 6L9 17l-5-5" {...stroke}/>,
    keyboard: <><rect x="2" y="6" width="20" height="12" rx="2" {...stroke}/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12" {...stroke}/></>,
    github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" {...stroke}/>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

window.Icon = Icon;
