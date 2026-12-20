/**
 * SeasonalEffects — drop-in seasonal particle overlay.
 * Usage: <body data-season="winter|spring|summer|autumn">
 *        <script src="../Seasonal%20Effects/seasonal-effects.js"></script>
 */
class SeasonalEffects {
  constructor(options = {}) {
    this.options = options;
    this.root = null;
    this.styleEl = null;
    this.reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  }

  config() {
    return {
      winter: {
        count: 36, fall: true, anim: "se-fall",
        size: [3, 8], dur: [8, 16], delay: [0, 10], opacity: [0.35, 0.85],
        dx: [-30, 30], dy: [110, 115], rot: [0, 90],
        colors: ["#FFFFFF", "#F0F4F8", "#DDE8F0", "#E6EEF5"],
        shape: () => ({ borderRadius: "50%" })
      },
      spring: {
        count: 28, fall: true, anim: "se-fall",
        size: [7, 14], dur: [9, 16], delay: [0, 12], opacity: [0.45, 0.8],
        dx: [-50, 50], dy: [110, 120], rot: [120, 420],
        colors: ["#FFB7C5", "#FFC1CC", "#FF9EB5", "#F7C5D5", "#FFD6E0", "#F2AFC1"],
        shape: () => ({ borderRadius: "60% 40% 60% 40% / 60% 40% 60% 40%" })
      },
      summer: {
        count: 22, fall: false, anim: "se-firefly",
        size: [3, 6], dur: [10, 20], delay: [0, 14], opacity: [0.2, 0.85],
        dx: [18, 55], dy: [6, 22], rot: [0, 0],
        colors: ["#D8FF6A", "#C8F55A", "#F3FF8A", "#BEEA4A"],
        shape: (color) => ({
          borderRadius: "50%",
          boxShadow: `0 0 6px 2px ${color}, 0 0 14px 6px rgba(200,255,90,0.35)`
        })
      },
      autumn: {
        count: 28, fall: true, anim: "se-fall",
        size: [10, 18], dur: [9, 17], delay: [0, 12], opacity: [0.5, 0.9],
        dx: [-60, 60], dy: [110, 125], rot: [180, 540],
        colors: ["#C0392B", "#D35400", "#E67E22", "#B7410E", "#8B4513", "#A0522D", "#CD6A1A"],
        shape: () => ({ borderRadius: "80% 0 55% 50% / 55% 0 80% 50%" })
      }
    };
  }

  start() {
    if (this.root || this.reduce.matches) return this;
    const season = (document.body && document.body.dataset.season || "").toLowerCase().trim();
    const cfg = this.config()[season];
    if (!cfg) return this;
    this.injectStyles();
    this.root = document.createElement("div");
    this.root.className = "se-root";
    this.root.setAttribute("aria-hidden", "true");
    document.body.appendChild(this.root);

    const mobile = window.matchMedia("(max-width: 640px)").matches;
    const count = mobile ? Math.round(cfg.count * 0.6) : cfg.count;
    for (let i = 0; i < count; i++) this.root.appendChild(this.particle(cfg));
    return this;
  }


particle(cfg) {
  const p = document.createElement("span");

  const color = cfg.colors[
    Math.floor(Math.random() * cfg.colors.length)
  ];

  const size = this.rand(cfg.size[0], cfg.size[1]);
  const dur = this.rand(cfg.dur[0], cfg.dur[1]);
  const delay = -this.rand(cfg.delay[0], cfg.delay[1]);
  const opacity = this.rand(cfg.opacity[0], cfg.opacity[1]);

  const dx = this.rand(cfg.dx[0], cfg.dx[1]) *
    (cfg.fall ? 1 : (Math.random() > 0.5 ? 1 : -1));

  const dy = this.rand(cfg.dy[0], cfg.dy[1]);
  const rot = this.rand(cfg.rot[0], cfg.rot[1]) *
    (Math.random() > 0.5 ? 1 : -1);

  const left = this.rand(0, 100);
  const top = cfg.fall ? this.rand(-10, -2) : this.rand(5, 90);

  Object.assign(p.style, {
    position: "absolute",
    left: left + "vw",
    top: top + "vh",
    width: size + "px",
    height: (cfg.anim === "se-firefly" ? size : size * 0.75) + "px",
    background: color,
    opacity: String(opacity),
    pointerEvents: "none",
    willChange: "transform, opacity",
    animation: `${cfg.anim} ${dur}s linear ${delay}s infinite`
  });

  // CSS custom properties: use setProperty()
  p.style.setProperty("--dx", dx.toFixed(2) + "vw");
  p.style.setProperty("--dy", dy.toFixed(2) + "vh");
  p.style.setProperty("--rot", rot.toFixed(0) + "deg");
  p.style.setProperty("--o", opacity.toFixed(2));

  // Seasonal particle shape
  Object.assign(p.style, cfg.shape(color));

  return p;
}


  injectStyles() {
    if (this.styleEl) return;
    this.styleEl = document.createElement("style");
    this.styleEl.textContent = `
.se-root{position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden;contain:layout style paint;}
@keyframes se-fall{
  0%{transform:translate3d(0,-10vh,0) rotate(0deg);opacity:0}
  10%{opacity:var(--o)}
  90%{opacity:var(--o)}
  100%{transform:translate3d(var(--dx),var(--dy),0) rotate(var(--rot));opacity:0}
}
@keyframes se-firefly{
  0%{transform:translate3d(0,0,0) scale(1);opacity:0}
  10%{opacity:var(--o)}
  30%{opacity:calc(var(--o) * 0.25);transform:translate3d(calc(var(--dx) * 0.3),calc(var(--dy) * 0.3),0) scale(0.8)}
  55%{opacity:var(--o);transform:translate3d(calc(var(--dx) * 0.6),calc(var(--dy) * 0.65),0) scale(1.1)}
  80%{opacity:calc(var(--o) * 0.2);transform:translate3d(calc(var(--dx) * 0.85),calc(var(--dy) * 0.9),0) scale(0.7)}
  100%{transform:translate3d(var(--dx),var(--dy),0) scale(1);opacity:0}
}
.se-root.se-paused * {
  animation-play-state: paused !important;
  visibility: hidden !important;
}
  `;
    document.head.appendChild(this.styleEl);
  }

  rand(min, max) { return Math.random() * (max - min) + min; }

  destroy() {
    if (this.root) this.root.remove();
    if (this.styleEl) this.styleEl.remove();
    this.root = this.styleEl = null;
  }
}

// auto-init (works as plain script from file://; no module/CORS dependency)
function _seBoot() {
  if (window.seasonalEffects && window.seasonalEffects.root) return;
  window.SeasonalEffects = SeasonalEffects;
  window.seasonalEffects = new SeasonalEffects().start();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", _seBoot, { once: true });
} else {
  _seBoot();
}
