# JANDASSS.ROUTE — BRAND KIT V3
Manuale operativo per la produzione di caroselli social (Instagram/TikTok) e relative caption.
Deriva dal brand skeleton V2.2 + la linea **Travel Book** introdotta dai preset 08/09.
Sostituisce i riferimenti V2.2 (`brand_kit_reference.html`, `Brand_Kit_V2_2_*.docx`) per tutto ciò che cambia.

---

## 00 — Che cosa è cambiato rispetto a V2.2

| V2.2 | V3 |
|---|---|
| 7 preset fissi (01–07), palette indipendenti dal destino | Preset per route; famiglia **TRAVEL BOOK**: palette derivata da bandiera/territorio/destinazione |
| Tipografia: Space Mono + Inter, max 2 famiglie | 4 famiglie: Space Mono (dati/meta), Inter (body), **Fraunces** italic (titoli), **Caveat 700** (note a mano) |
| Testo primario `#F4F4F5` | **Paper cream `#F4EEE0`** |
| Slide standard: 8 | **9–10** slide (route, pack light, QR map autonome) |
| Nessuna emoji (assoluto) | Vietate nelle slide; **emoji flag consentita solo nelle caption** |
| Slide HTML statiche | Slide HTML con animazione (pause button), footer route-brand |

Resta invariato il **brand skeleton**: tag `[PARENTESI]`, box squadrati bordo 1px, safe area
96/72 px, formato 1080×1350 (4:5), una idea per slide, dati concreti, un solo preset per carosello.

---

## 01 — Token colore (canonici)

Ogni slide definisce il suo set di token su `.slide`. Nomi fissi:

| Token | Ruolo | Esempio (Georgia) |
|---|---|---|
| `--bg` | Base del mood (bandiera/destinazione) | `#2B1320` bordeaux vineyard |
| `--bg2` | Base secondaria (hover, blocchi) | `#3A1C29` |
| `--text` | Paper cream, testo primario | `#F4EEE0` |
| `--text-muted` / `--page-muted` | Testo secondario, tinta della base | `#B9A4AC` |
| `--accent` | Accento primario | `#C81E3C` flag red |
| `--accent2` | Accento secondario (max 1–2 elementi/slide) | `#F4EEE0` flag white |
| `--paper` | Carta (note, washi, boarding pass) | `#F4EEE0` |
| `--ink` | Inchiostri su carta | `#2A1520` |
| `--sand` | Giallo sabbia (dettagli, doodle) | `#E2B23A` |
| `--grid-line` | Riga griglia, rgba accent ~5% | `rgba(244,238,224,.05)` |
| `--grid-coord` | Coordinate/punti, rgba accent ~15–20% | `rgba(244,238,224,.15)` |

Sfondo slide: `--bg` + puntini radiali `radial-gradient(rgba(text,.05) 1px, transparent 1px)` su griglia 8px.

---

## 02 — Registro preset (attuali)

### Preset 08 — COASTAL / WIND / LIGHTHOUSE (Texel)
- Base `#0A1F2B` sea-teal · accent `#E4513F` lighthouse red · accent2 `#E2B23A` sand yellow
- Flag strip 5 colonne (larghezza 1.2/1/1/1/1.2fr)
- DNA: note scritte a mano, outlined day numbers, paper note con hard offset shadow
- Scope: coste, isole, mete eoliche, lighthouse

### Preset 09 — TRAVEL BOOK (Georgia, Azerbaigian — stessa DNA, palette destino)
| | Georgia | Azerbaigian |
|---|---|---|
| `--bg` | `#2B1320` bordeaux vineyard | `#0B2530` Caspian deep blue |
| `--bg2` | `#3A1C29` | `#0F2E3B` |
| `--accent` | `#C81E3C` flag red | `#E4002B` flag red — FIRE |
| `--accent2` | `#F4EEE0` flag white | `#00AF66` flag green — SILK ROAD |
| `--flag-blue` | `#F4EEE0` | `#0092BC` |
| muted | `#B9A4AC` | `#9DB4BC` |

- Flag strip 3 bande a 10px, bordo superiore slide, fuori safe area
- DNA: Fraunces italic titles, Caveat 700 hand notes (rotazione variabile, brush underline,
  alternano sand/red), timbri passaporto, boarding-pass stub, washi-taped photos,
  hand day numbers, doodles
- Scope: rotte "travel book", paesi con forte identità visiva in bandiera

### Preset legacy V2.2 (01–07) — archivio
Validi per caroselli puramente editoriali/urbani senza Travel Book DNA.
Non usano paper cream, flag strip, Fraunces o Caveat.

Regola invariata: **un solo preset per carosello**; accent secondario max 1–2 elementi per slide.

---

## 03 — Tipografia (4 famiglie, gerarchia prima del colore)

| Livello | Famiglia | Uso |
|---|---|---|
| DISPLAY / TITOLI | **Fraunces** italic 600 | `.title-display`, `.title-medium` — il tocco travel-book |
| DATI / META | Space Mono 400/700 | coordinate, tag `[BRUTALISM · DAY 03]`, numeri slide, budget, `SLIDE 01 / 09` |
| BODY | Inter 400/700 | descrizioni, contesto, ≥20pt in resa mobile |
| HAND | Caveat 600/700 | annotazioni a mano, day numbers scritti, doodle label |

Google Fonts: `Space+Mono:wght@400;700 & Inter:wght@400;700 & Caveat:wght@600;700 & Fraunces:ital,opsz,wght@1,9..144,600`

Regole ereditate: ALL CAPS su Space Mono; max 2–3 bold per paragrafo Inter; Fraunces solo italic (600).

---

## 04 — Elementi firma Travel Book

- **Flag strip**: 10px in alto, bande della bandiera del paese (3 o 5 colonne), fuori safe area
- **Timbri passaporto**: `★ nome-paese ★` circolare/stampato, data in slide budget/outro
- **Boarding-pass stub**: dati volo in stile talloncino (route + orologio: `MXP → TBS · 07:00`)
- **Washi tape**: foto incollate con nastro, leggermente ruotate
- **Paper note**: blocco carta `--paper` + ink `--ink` con hard offset shadow (no blur)
- **Hand day numbers**: numerazione giorni scritta a mano (Caveat), rotazione variabile
- **Brush underline**: sottolineature a pennello in accent/sand
- **Doodles**: tratti decorativi minimi, mai come riempimento

---

## 05 — Architettura carosello (9–10 slide)

| # | Slide | Funzione |
|---|---|---|
| 01 | COVER | Titolo + gancio + coordinata + volo + budget/persona + dates |
| 02 | ROUTE | Header numerico (`8 days · 1 base`), mappa stylised, riga per giorno |
| 03–06 | CAPITOLI | 1 giorno/zona per slide: tag `[THEME · DAY NN]`, 3–5 spot, 1 nota operativa; `LOCAL:` per chapter culinaria/locale |
| 07 | PACK LIGHT | Solo se il viaggio è attrezzato (e-bike, hiking) — altrimenti saltata |
| 08 | FIELD NOTES | 4–6 regole operative, condizionale → azione |
| 09 | BUDGET | 5–6 righe + totale range + riga-judge + nota prezzi ("RECHECK 2027") |
| 10 | QR MAP / OUTRO | QR "scan me → maps", timbro, data, aeroporto, firma route |

Footer: `JANDASSS.ROUTE — PRESET NN — NOME` + `@jandasss.route` + scroll-top + pause animation.

---

## 06 — Caption (artefatto nuovo)

Template unico per tutti i paesi:

```
🏳️ PAESE

X days, Y bases

3 righe narrative (inglese):
1. città/gateway — cosa la definisce
2. fuori città — i numeri e le sorprese del route
3. cibo/costume o dettaglio sensoriale

Full route on the map, link in bio.

#hashtags (5)
```

- `X days, Y bases` identico all'header numerico della slide 02
- Ogni dato numerico della caption ha la sua slide-capitolo
- "Link in bio" ⇄ slide QR map
- Emoji flag: **solo qui**, mai nelle slide
- File: `Caption.txt` nella root della route (C maiuscola, estensione `.txt`)

---

## 07 — Do / Don't (v3)

**DO**
- Palette derivata dal destino: bandiera, mare, territorio, bandiera in flag strip
- Paper cream `#F4EEE0` come testo unico; tinta muted dalla stessa base
- Fraunces italic per i titoli, Caveat per le annotate a mano, Space Mono per i dati
- Un dato concreto per ogni affermazione ("1762 without a single nail")
- Tag `[TEMA · DAY NN]` e una nota operativa per chapter
- Puntini 8px sullo sfondo, griglia `--grid-line`/`--grid-coord` coerenti con l'accent

**DON'T**
- `#F4F4F5` nelle route Travel Book (è il bianco V2.2)
- Mescolare preset diversi o introdurre accenti di preset diversi nella stessa slide
- Emoji nelle slide (la caption è l'unico posto)
- Pill/rounded con sfondo pieno; blur ombre sulle paper note (hard offset)
- Fraunces in tondo o Caveat per dati (la hand è decorativa, non informativa)
- Slide riempiute: se non entra, si taglia

---

## 08 — Checklist di produzione

- [ ] Formato 1080×1350, safe area 96/72 rispettata
- [ ] Preset scelto = un solo per carosello, token completi (`--bg`, `--bg2`, `--text`, `--text-muted`, `--accent`, `--accent2`, `--paper`, `--ink`, `--sand`, `--grid-*`)
- [ ] Flag strip in cima (10px), fuori safe area
- [ ] Font caricati: Space Mono, Inter, Caveat, Fraunces
- [ ] Fraunces solo italic, Caveat solo annotazioni, Inter ≥20pt mobile
- [ ] Numerazione `SLIDE NN / 10` in Space Mono
- [ ] Budget con totale range + nota prezzi/recheck
- [ ] QR map finale + timbro + firma route nel footer
- [ ] Caption nel template §06, `X days, Y bases` = header slide 02
- [ ] Nessun'emoji nelle slide; PNG slide rigenerati in `slides/`
- [ ] Pause button funzionante; scroll-top presente

---

## 09 — Referenze nella repo

- `TEMPLATE.md` — struttura itinerario → slides (7 blocchi) e trasposizione caption
- `Docs/brand_kit_reference.html` + `Docs/Brand_Kit_V2_2_*.docx` — V2.2, skeleton e preset 01–07 (archivio)
- `Docs/jandasss_route_profile.*` — profilo route
- Route live: `Georgia - April/` (preset 09), `Azerbaigian - February/` (preset 09), `Holland - June/` (preset 08)
