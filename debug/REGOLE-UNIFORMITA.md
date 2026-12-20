# Regole ferree — itinerari uguali e bottoni identici

**File di riferimento:** `Poland - September/index.html` (Modello A).  
**Valido per:** tutti gli `index.html` dentro le cartelle degli itinerari. **Non** toccare l'`index.html` della root.

---

## 1. Layout slide — copiare il Modello A

### Struttura obbligatoria

```html
<div class="grid-bg" id="grid-bg" aria-hidden="true"></div>
<header class="site-header">…</header>
<div class="header-divider"><div class="header-divider-line"></div></div>
<main class="gallery">
  <!-- JS inserisce: .slide-number, poi .slide-wrap > .slide -->
</main>
```

Non scrivere `.slide-number` / `.slide-wrap` a mano negli itinerari JS-generati. Devono essere iniettati dallo script in fondo.

### CSS obbligatorio

```css
html{scroll-behavior:smooth;overflow-x:hidden;}          /* NIENTE --scale:.75 */

body{background:var(--page-bg);color:var(--page-text);font-family:var(--font-mono);min-height:100vh;overflow-x:hidden;-webkit-font-smoothing:antialiased;}
body{display:flex;flex-direction:column;align-items:center;gap:32px;padding:40px 0 80px;}

.site-header{position:relative;z-index:10;max-width:900px;margin:0 auto;padding:40px 24px 32px;display:flex;align-items:center;justify-content:space-between;gap:24px;}
.header-divider{position:relative;z-index:10;max-width:900px;margin:0 auto 48px;padding:0 24px;}
.header-divider-line{width:100%;height:1px;background:var(--page-accent);opacity:.2;}

.gallery{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:40px;padding:0 24px 80px;}

.slide-number{position:relative;z-index:1;font-family:var(--font-mono);font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--page-muted);opacity:.5;width:min(860px,calc(100vw - 48px));text-align:left;padding:0 4px;margin-bottom:-32px;}

.slide-wrap{
  --card-max:min(860px,calc(100vw - 48px));
  --scale:calc(var(--card-max)/1080px);
  width:1080px;
  height:1350px;
  transform:scale(var(--scale));
  transform-origin:top center;
  margin-bottom:calc(1350px * var(--scale) - 1350px);
  box-shadow:0 0 0 1px rgba(200,146,74,.12),0 32px 80px rgba(0,0,0,.6);
  border-radius:2px;
  overflow:hidden;
  flex-shrink:0;
}

.slide{width:1080px;height:1350px;position:relative;overflow:hidden;flex-shrink:0;}
```

Il colore dello `box-shadow` può cambiare per pagina, **la geometria no**.

### JS obbligatorio (in fondo al body, prima dei bottoni)

```js
(function () {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  const slides = gallery.querySelectorAll('.slide');
  slides.forEach((slide, i) => {
    const label = document.createElement('div');
    label.className = 'slide-number';
    label.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    gallery.insertBefore(label, slide);
    const wrap = document.createElement('div');
    wrap.className = 'slide-wrap';
    slide.parentNode.insertBefore(wrap, slide);
    wrap.appendChild(slide);
  });
})();
```

### Misure di riferimento (viewport 1280×900, solo contenuto pagina)

| Elemento | Valore |
|---|---|
| `body padding-top` | `40px` |
| `.site-header` top | `40` |
| `.header-title` top | `80` |
| `.header-divider` top | `185` |
| `.slide-number` top | `266`, larghezza `860` |
| prima `.slide` | top `289`, left `191`, **`860×1075`** |
| `.slide .safe` | top `365`, left `248`, `745×922` |

In uno screenshot browser pieno (1919×1079) la barra del browser aggiunge ~80 px: la prima slide appare quindi a `y≈370`.

### Divieti assoluti

- No `--scale:.75` su `html`.
- No JS `fit()` che scrive `--scale` su `document.documentElement`.
- No `.slide-frame`.
- No `.slide-wrap` con `position:absolute` / `transform-origin:top left`.
- No `.gallery{padding:0 0 80px;}` (serve `0 24px 80px`).
- No slide `1080×1350` non scalate: devono stare dentro `.slide-wrap`.
- No regole `.season-toggle` chiuse dentro `@media(max-width:540px)` (è successo e ha rotto i bottoni).
- Se una pagina sembra “di 40 px più alta”, controlla prima che esista la seconda regola `body{...padding:40px 0 80px;}` e poi fai **hard refresh**: le versioni cachate hanno ingannato più volte.

---

## 2. Bottoni — posizione, stile, ordine

### Ordine nel DOM (obbligatorio)

```html
<!-- SCROLL TO TOP -->
<button class="scroll-top" id="scrollTop" aria-label="Back to top">
  <svg viewBox="0 0 20 20" fill="none"><path d="M10 15V5M10 5L5 10M10 5L15 10" stroke="var(--page-bg)" stroke-width="2" stroke-linecap="square"/></svg>
</button>

<!-- PAUSE ANIMATION -->
<button class="season-toggle" id="seasonToggle" type="button" aria-label="Disattiva effetti stagionali" aria-pressed="false" title="Disattiva effetti stagionali">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
  </svg>
</button>

<script src="../Seasonal%20Effects/seasonal-effects.js"></script>
<script>
  /* UI: scrollTop + seasonToggle */
</script>
```

- Lo script `seasonal-effects.js` è **script normale**, non `type="module"` (serve anche da `file://`).
- Il percorso deve essere `../Seasonal%20Effects/seasonal-effects.js` con lo spazio codificato.
- Lo script va **prima** dello script inline che usa `window.seasonalEffects`.

### CSS obbligatorio

```css
.scroll-top {
  position: fixed; bottom: 32px; right: 32px; z-index: 100;
  width: 52px; height: 52px;
  background: var(--page-accent);
  border: none; border-radius: 0;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  opacity: 0; pointer-events: none;
  transition: opacity .25s, transform .25s;
  box-shadow: 0 4px 24px rgba(0,0,0,.4);
}
.scroll-top.visible{opacity:1;pointer-events:auto;}
.scroll-top:hover{transform:translateY(-3px);}
.scroll-top svg{width:20px;height:20px;flex-shrink:0;}

.season-toggle{
  position:fixed; bottom:32px; right:96px; z-index:100;
  width:52px; height:52px;
  background:var(--bg2,#1C1510);
  color:var(--page-accent,var(--accent,#C8924A));
  border:1px solid var(--page-accent,var(--accent,#C8924A));
  border-radius:0; cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  opacity:0; pointer-events:none; transform:translateY(4px);
  transition:opacity .25s, transform .25s;
}
.season-toggle.visible{opacity:1;pointer-events:auto;transform:translateY(0);}
.season-toggle:hover{transform:translateY(-3px);background:var(--bg2,#1C1510);color:var(--page-accent,var(--accent,#C8924A));}
.season-toggle svg{width:19px;height:19px;}
.season-toggle.is-paused{opacity:.65;}
.season-toggle.is-paused:hover{opacity:.65;}

@media (max-width:540px){
  .scroll-top{bottom:20px;right:20px;width:44px;height:44px;}
  .season-toggle{bottom:20px;right:76px;width:44px;height:44px;}
}

button:not(:disabled):hover{outline:3px solid rgba(255,255,255,0.85);outline-offset:0px;}
```

Regole importanti:

- `--accent` / `--bg2` spesso esistono **solo dentro `.slide`**. Il bottone è fuori, quindi usa sempre i fallback scritti sopra.
- I due bottoni non si sovrappongono: `scroll-top` a `right:32px`, `season-toggle` a `right:96px` (desktop) / `20px` e `76px` (mobile).
- Nessun `border-radius` sui bottoni: `0`.
- Stessa dimensione su tutte le pagine: `52×52` desktop, `44×44` mobile.

### JS obbligatorio per i bottoni

```js
function _initSeasonUi() {
  const btn = document.getElementById('scrollTop');
  const toggle = document.getElementById('seasonToggle');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (btn) btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  const effects = window.seasonalEffects;
  if (toggle && effects && effects.root) {
    toggle.addEventListener('click', function () {
      const paused = effects.root.classList.toggle('se-paused');
      toggle.classList.toggle('is-paused', paused);
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', paused ? 'Attiva effetti stagionali' : 'Disattiva effetti stagionali');
      toggle.title = paused ? 'Attiva effetti stagionali' : 'Disattiva effetti stagionali';
      toggle.innerHTML = paused
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 5 12 7-12 7V5z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    });
  } else if (toggle) {
    toggle.style.display = 'none';
  }

  function updateButtons() {
    const visible = window.scrollY > 400;
    if (btn) btn.classList.toggle('visible', visible);
    if (toggle) toggle.classList.toggle('visible', visible);
  }
  window.addEventListener('scroll', updateButtons, { passive: true });
  updateButtons();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _initSeasonUi, { once: true });
} else {
  _initSeasonUi();
}
```

- I bottoni compaiono **solo dopo `scrollY > 400`**. Se sembrano spariti, scorrere prima.
- `aria-pressed`, `aria-label`, `title` e icona devono restare sincronizzati con `.se-paused`.
- Chiudere `_initSeasonUi` con `}` e usare il guard `readyState`: una volta era rimasto un `});` e lo script intero non partiva.

---

## 3. Stagioni (non cambiano il layout)

| `data-season` | Itinerari |
|---|---|
| `winter` | `Azerbaigian - February`, `Serbia - New Years eve` |
| `spring` | `Georgia - April` |
| `summer` | `Holland - June` |
| `autumn` | `Germany - October`, `Germany - November`, `Latvia - October`, `Poland - September`, `Poland - November` |

`Azerbaigian - February` è `winter` (fiocchi bianchi): non cambiarlo in `autumn`.

---

## 4. Verifica rapida prima di dire “fatto”

```bash
rg -n "slide-wrap|slide-number|seasonToggle|se-paused|readyState" "PERCORSO/index.html"
node --check <script inline estratto>
```

Confronto visivo: headless Edge a `1280×900`, le prime slide devono dare sempre:

```json
{"top":289,"left":191,"w":860,"h":1075}
```

Se i numeri tornano ma lo screenshot no: **è cache, non CSS**. Hard refresh e riapri il file.
