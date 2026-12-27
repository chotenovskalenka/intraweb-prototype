# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A prototype for **Vhaaji** (Lesní školka Vhaaji), a Czech forest kindergarten. There are three apps, one per role:

- **guide/teacher** ("průvodce", mobile): dashboard (přehled), attendance, news ("novinky" — create + WhatsApp share), messages ("vzkazy" — log of one-family messages both ways, `screens/vzkazy.js`), program planning, events + calendar ("Kalendář a akce" — one section, Seznam / Měsíc toggle), staff shifts, children roster, cultural fund, contacts. Roles pinned by link `?role=`: `pruvodce` / `vedouci` / `hospodarka` (shown as „Kulturní fond" in the UI, never „Hospodářka"; an ordinary guide plus the fund, nothing else — only `vedouci` writes attendance, only `kuchyn` edits the menu) / **`kuchyn`** (Ksenia — sees only a portions dashboard, tomorrow's lunch order with the e-mail to the supplier (`screens/objednavka.js`), the menu and contacts; see `screens/kuchyn.js`).
- **parent** ("rodič", mobile): overview, news ("novinky"), attendance, child profile, payments, calendar, photos, contacts.
- **management** ("vedení / administrativa", **desktop-first**): dashboard (přehled), attendance (docházka, read-only), news ("novinky", dřív aktuality), meetings & evaluations (porady), payments (platby), make-up days (náhrady). The **hospodářka** (bursar) role folds into this app — no fourth role. Unlike the mobile apps it is used on a laptop (sidebar shell, not a drawer) and **sees the three MaHaJa schools** — Vhaaji, Jaata, Maata; Kouzlo lesa is not there, it has its own entry (the mobile apps stay single-school). Phase 3 execution plan: [docs/plan-faze-3.md](docs/plan-faze-3.md).

Each app is built from **modular source files in `src/`** and compiled by [build.sh](build.sh) into a **single self-contained file in `dist/`** for sharing with respondents. All UI text and domain vocabulary is **Czech**. No framework, no package manager, no test suite. The only external network dependency is the Google Fonts `<link>` (Bricolage Grotesque + Inter). The logo is an inline PNG `data:` URI (offline).

The restructuring from the original monoliths into this layout is documented in [docs/plan-faze-0.md](docs/plan-faze-0.md); decisions and known bugs are logged in [docs/decision-log.md](docs/decision-log.md). Product brief: [docs/BRIEF.md](docs/BRIEF.md). Developer handoff (rules with confirmed / proposal / to-verify labels, open questions): [docs/predani-vyvoj.md](docs/predani-vyvoj.md) — keep it in sync when a rule or permission changes.

## Discovery (výzkum před prototypem)

Podklady z discovery fáze leží ve složce `discovery/`:

- `discovery/příprava/` — Research brief, Design brief, scénáře rozhovorů
  (stakeholdeři: Terka/Eva/Radka/Pat; hloubkové rozhovory: průvodci a rodiče)
  a dva desk-research reporty (trh ŠIS, legislativa, outdoor UX).
- `discovery/přepisy/` — přepisy hloubkových rozhovorů s 9 respondenty (majitelka,
  vedení, vývojář, průvodkyně, rodiče; 12 nahrávek). Obsahují jména respondentů —
  **osobní data, do veřejného repa nepatří** (stejný režim jako `podklady/`).
- `discovery/validace/` — nezávislý průchod přepisy: analýza po respondentech,
  verifikace a rozpory, syntéza s citacemi, srovnání s původním Miro boardem.
  Obsahuje citace a jména, **rovněž mimo git**.

**Zjištění bez osobních údajů:** [docs/vyzkum-zjisteni.md](docs/vyzkum-zjisteni.md) —
12 témat s uvedenou mírou opory (kolik respondentů které zjištění doložilo), omezení
vzorku a sekce „co data neříkají". Tohle je verze, ze které se má citovat.

Kontext z briefů, který drží celý projekt:

- **Zadání:** Tereza V. (majitelka sítě Maata Modrá + Zelená, Jaata, Vhaaji;
  Kouzlo lesa je cizí školka, jen chce intraweb). Výzkum: Lenka Ch. + Veronika N.,
  vývoj: Patrik Ch. Redesign probíhá **v rámci stávajícího systému** — komerční
  řešení (Twigsee apod.) majitelka odmítla, slouží jen jako benchmark.
- **Výzkumný problém:** intraweb slouží jen na docházku/matriku/fakturaci;
  zbytek žije v ~10 Google tabulkách a ~6 typech WA skupin → roztříštěnost,
  časová zátěž, nízká důvěryhodnost intrawebu jako zdroje pravdy.
- **Klíčová hodnota z výzkumu:** „telefon před dětmi je tabu" — průvodci pracují
  v terénu na mobilu, ale nesmí u dětí do telefonu koukat déle než vteřiny.
  Z toho plyne celý design průvodcovské appky (informace hned vidět, ne hledat).
- **Tři skupiny uživatelů** (odpovídají třem appkám): průvodci (mobil, terén),
  rodiče (jedno důvěryhodné místo pro informace), vedení/administrativa
  (Eva, Radka — fakturace a matrika, duplicitní zadávání dat).

## Project structure

```text
index.html              root rozcestník, one card per school (parent, lead guide, design system) + other roles — hosting entry point
build.sh                inlines src/ modules → single-file dist/*.html
/src
  pruvodce.html         shell: head + static markup + <link>/<script> tags
  rodic.html
  admin.html            management app shell (desktop sidebar, not a drawer)
  /styles               loaded in cascade order (see below)
    tokens.css          design tokens (semantic CSS variables)
    base.css            reset, body
    layout.css          .phone/.screen/.scroll/.topbar/drawer/scrim (mobile apps)
    layout-admin.css    desktop shell: .admin/.sidebar/.sb-item/.main/.topbar-a
    components.css      shared components (.tile, .row, .btn-*, .modal, .bdg, …)
    screens-pruvodce.css  guide-only screen styles
    screens-rodic.css     parent-only screen styles
    screens-admin.css     management-only screen styles
  /scripts
    shared.js           helpers used by all apps (avHash, avatar, esc, DOW, wd, …)
    /pruvodce           data.js, core.js, modals.js, screens/*.js
    /rodic              data.js, core.js, modals.js, screens/*.js
    /admin              data.js, core.js, screens/*.js (no modals yet)
/dist                   BUILD OUTPUT — do not edit by hand
  prototyp_pruvodce.html
  prototyp_rodic.html
  prototyp_admin.html
  index.html            generated rozcestník (relative links)
/docs                   BRIEF.md, plan-faze-*.md, decision-log.md, flows.md, objekty-systemu.md
```

The admin app loads its CSS in the order `tokens.css → base.css → layout-admin.css → components.css → skin-vhaaji.css → skolky.css → screens-admin.css` (no `layout.css`; `layout-admin.css` replaces the mobile shell). Its `<script src>` order is `shared.js → data.js → screens/*.js → core.js` (no `modals.js` — admin has no overlays in phase 3.1).

## Running / previewing

- **Edit + preview live:** open `src/pruvodce.html` or `src/rodic.html` directly (`open src/rodic.html`, works over `file://`), or serve the repo (`python3 -m http.server`) and load `http://localhost:8000/src/rodic.html`. The `src/` files pull CSS/JS via relative `<link>`/`<script src>` — no build needed to see changes.
- **Share with respondents:** run `./build.sh`, then send `dist/prototyp_*.html` (each is one offline-capable file). `index.html` (root) is the entry point for hosting.

## Build

`./build.sh` (bash, no dependencies, idempotent, run from repo root) reads each `src/*.html`, inlines every local `<link rel="stylesheet">` into `<style>…</style>` and every local `<script src>` into `<script>…</script>`, and writes `dist/prototyp_<name>.html`. External URLs (Google Fonts) are left as-is. It also regenerates `dist/index.html`.

**Rule: never edit `dist/` by hand — it is generated. Edit `src/` and run `./build.sh`.**

## Load order matters (do not reorder casually)

- **`<script src>` order** (in each `src/*.html`): `shared.js` → `data.js` → `screens/*.js` → `modals.js` → `core.js`. Scripts are classic (not ES modules) and share one global scope; `core.js` is last because it runs the initial `render()` and reads constants/functions defined earlier.
- **CSS `<link>` order** (cascade): `tokens.css` → `base.css` → `layout.css` → `components.css` → `screens-*.css`. Screen styles load last so app-specific overrides win at equal specificity.

## Architecture (both apps share the same pattern)

- **No framework.** State lives in top-level `let`/`const` variables (in `core.js` / `data.js`). There is no reactivity — every state mutation ends by calling `render()`, which rewrites `#content.innerHTML` from a string built by the current section's render function.
- **Section routing:** `SECTIONS` is an array of `[key, label, icon]`. `RENDER` maps each section key to a `renderX()` function (defined in `screens/<key>.js`). `section` holds the active key; the drawer navigation calls `go(key)`.
- **Handlers are global.** Inline `onclick=`/`oninput=` in the generated HTML call functions assigned to `window.*`. When adding interactivity, define the handler as `window.foo = ...` in the relevant screen file and reference it inline in the template string.
- **Overlays / modals differ per app.** Guide: nullable state vars (`modal`, `shiftM`, `cellM`, `detailA`) drive `renderModalRoot()` filling `#modalRoot` (`pruvodce/modals.js`). Parent: an `overlay` state var renders inline into `#content` (`rodic/modals.js`).
- **Vhaaji children** (names, attendance regime, birth dates, preschoolers, allergies, parents) live once in `src/scripts/deti-vhaaji.js`, loaded before `data.js` by both the guide and the admin app. Don't duplicate them.
- **Data is seeded demo data** in-memory (`raw`/`data`/`AKCE`/`GUIDESHIFT` in the guide; `children`/`NEWS`/`EVENTS`/`MENUS` in the parent), in each app's `data.js`. Mutations are lost on reload — this is a prototype, not persisted.
- **Avatars** are generated deterministically as inline SVG from a name hash (`avHash` → `avatar()` in `shared.js`); no image assets.
- **Focus preservation:** because `render()` destroys inputs, search fields use `renderKeepFocus()` to avoid losing cursor position on each keystroke.

### Domain model / conventions to preserve

- **Oslovení uživatele (mikrocopy, fáze 4.4):** the **guide/pruvodce app tyká** (informal 2nd person: „Klepni", „nastav"), the **parent/rodic app vyká** (formal: „Klepněte", „Vyberte", „váš"). The admin app is impersonal. Keep any new UI text consistent with the app's form. Dates are formatted „D. M. RRRR" (spaces).
- **No middle dot „·" as a separator in UI text** (designer's rule, 27. 10. 2026). Separate by meaning: category → colon („Nemoc: Zvracela v noci…"), two sentences/facts → full stop, trailing time or detail → parentheses („Rodinné důvody (7:15)", „Táňa (otevírá)"), label–value or range → spaced en dash „ – " (never two dashes in one text). Details in [docs/design-system.md](docs/design-system.md) „Přístupnost a mikrocopy". Existing `·` in code (~150) gets converted when a screen is reworked.
- **State colours go through `--state-*` tokens** (ok/info/warn/danger/neutral/muted/brand, each `-ink`/`-bg`); the shared attendance-code map `CODES` lives in `shared.js`. Never hardcode a state colour — see [docs/design-system.md](docs/design-system.md) „Komponenty a stavy".
- **All-day attendance depends on the school** – `jeCeloden(id,dow)` in `skoly.js`: Vhaaji Tuesday, **Jaata Thursday** (derived from real billing sheets), **Maata every day**, Kouzlo lesa Tuesday until verified; on other days those children count as afternoon. Times are the same everywhere: 13:00 / 15:00 / 17:00. Never hardcode `wd(d)===1`.
- **Admin attendance (`admin/screens/dochazka.js`)** has Den / Týden / Měsíc over May–June 2026. Everything derives from `denDitete(c,m,d)` in `admin/data.js`; violet (`--state-makeup-*`) = make-up time used, the child stays longer than usual. May meals (`soucetKvetna`) feed both the month grid and the invoices issued in Platby, so the totals must match.
- **Attendance codes:** `C` celodenní (all-day), `D` dopolední (morning), `O` odpolední (afternoon), `OM` omluven (excused absent), empty/`N` = absent. The parent app additionally uses `NE` (neomluveno) where the guide uses empty. Keep letter codes consistent across both apps (unifying the extra states is deferred — see decision-log).
- **The "current day" is hardcoded** to Wednesday June 3, 2026. Guide: `TODAYD=3` (day of month) + `TODAY=2` (weekday index, Wed). Parent: `TODAY=3` (day of month), plus `NOW={d:3,h:7,m:40}` (simulated "now", St 3. 6. 7:40, before the 8:30 programme start — no `Date.now()`; used by the omluvenka deadline). The guide app keeps its own `TEDCAS='10:00'` on purpose, to demo the lead guide recording an absence after 8:30. The prototype operates within June 2026 only; past days are read-only ("locked"), future days editable.
- **Omluvenka (excuse) — parent app** (`child.omluvenky` in `data.js`; flow in `rodic/modals.js` overlay `omluvenka`). Rodič omlouvá dítě z dashboardu / sekce Docházka a náhrady: rozsah od–do, důvod, deadline vysvětlený před i po odeslání. **Deadline rule:** excuse allowed until **20:00 of the previous day** (`beforeDeadline(d)`; matches the real intraweb — see decision-log "revize dle reality"); after that the parent can only report the absence with a reason (until 8:30): the day becomes **neomluveno** (`NE`), **no náhrada**; from 8:30 the lead guide changes the planned attendance to neomluveno (reason optional). There is no „nevyřešeno" state. States: `vcas` / `po-deadlinu` / `zrusena`. Full spec (attributes, transitions) in [docs/objekty-systemu.md](docs/objekty-systemu.md).
- **Náhrada (make-up day) — parent app** (`child.nahrady` array in `data.js`). Counted in **hours** (since 10. 10. 2026, same as the admin): each timely-excused day credits **20 % of its length** (Vhaaji rule — morning 5 h → 1 h, afternoon 7 h → 1.4 h, Tuesday all-day 9 h → 1.8 h), one record per excused day carrying `h`; expires **at the end of the school year (30. 6.)** — make-up days don't carry over (matches reality). States: `dostupna` / `naplanovana` / `vyuzita` / `expirovana` / `nevznikla` (late excuse). The available balance (hours) is **always derived** from the array via `dostupne(child)` — never stored as a number. The admin's Náhrady section computes the same per child, with a rule per school (`NAHR_PRAVIDLA` in `skoly.js`, shared by both apps; Maata has a fixed yearly package that excuses don't change – `jeBalik`). Planning/consuming a náhrada (picking a make-up day) is out of scope; `naplanovana` only appears in seed data. The parent's `dochazka` section is labelled **"Docházka a náhrady"** and holds the náhrady + omluvenky lists above the attendance calendar.
- **Cultural fund** (`fond`) is tracked **per child**, not per class; paid events deduct only from children who attended and joined the event (see `renderOdecet`/`presentIdx` in the guide app).
- **Guide dashboard (`prehled`) — the app's start screen** (`section='prehled'`, first entry in `SECTIONS`; `screens/prehled.js`). Shows today at a glance and is the entry point of Flow 1 (attendance): counts (derived from `counts()`, never hardcoded), who's absent today and why, the week's poem/song (current week = `Math.floor((TODAYD-1)/7)` of `TEMA.tydny`), health notes, today's event — one tap into the daily roster (`goDochTab`/`go('dochazka')`). A **parental excuse** propagated from a parent is simulated in seed only (`child.parentExcuse={time,reason}`, rendered via `parentExcuseLine`); it is **display-only** — the two apps still share no data. **Offline/sync states are deliberately deferred** — see decision-log fáze 2 and `docs/flows.md` Flow 1.
- **Třídnice (class book / day log)** — guide section `tridnice` (`screens/tridnice.js`; data `TR_*` in `pruvodce/tridnice-data.js`, loaded right after `data.js`) + admin section `tridnice` (`admin/screens/tridnice.js`, own seed). Modelled on Jaata's real 2024/25 workbook (in `podklady/`, personal data). Guides write it (views Den and Týden; the week's child notes are a collapsible part of Týden); management reads it across schools, sees what's missing, prints a week, lists evaluations for inspection. Rules: **no submit/close** — each field saves while typing and records who/when (written retroactively by several people); day state is **derived** from filled fields (`trStav`); **child notes are internal only** (`TR_DETI`; written only in the day view's „K dětem" block, read per week in the Týden view, per year in the child profile via `trDetiRok`, and by management in an internal no-print block — never printed, no child names in the public part). **Unlike the rest of the prototype, the class book spans the whole school year 2025/26** (1. 9. 2025 – today): days are keyed by date `RRRRMMDD` (`TR_DNES`, `TR_KAL`, `trInfo(k)`), not by June day; the past is generated deterministically in `tridnice-data.js` (themes, festivals on their own day, realistic gaps), the week of 1.–5. 6. is hand-written. Decision: decision-log „Třídnice v IS".

## Styling

Design tokens are defined as semantic `:root` CSS variables in [src/styles/tokens.css](src/styles/tokens.css): colors (`--color-primary`, `--color-accent`, `--color-accent-ink`, `--color-accent-soft`, `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-on-primary`, `--color-danger`, …), soft UI tints (`--tint-green/rose/ochre/blue`), `--radius-md`, and fonts `--font-serif` (**Bricolage Grotesque**, headings — note the token name is historical, the value is sans-serif) / `--font-sans` (**Inter**, body/UI). A `--space-*` scale exists but is not yet used. **The palette and typography are the approved Vhaaji identity derived from vhaaji.cz** (fáze 4.2 redesign — see [docs/design-system.md](docs/design-system.md)); the earlier forest palette + Fraunces/Hanken were unapproved scaffolding. Never hardcode colors — always go through tokens. **The guide app also loads the Vhaaji skin** [src/styles/skin-vhaaji.css](src/styles/skin-vhaaji.css) (direction „Deník z háje", 27. 10. 2026): Alegreya / Lexend (the hand-written Itim accent for the poem was dropped 28. 10. 2026), borderless cards, blob tiles, pill buttons, watercolour header and the designer's linocut illustrations from [src/scripts/kresby.js](src/scripts/kresby.js) (`kresba()`, seasonal `kresbaPtacek()`). **Schools:** `?skolka=vhaaji|jaata|maata` switches colours, header background, pictures, name, contacts, logo and the make-up rule; fonts, layout and state colours are shared (decision 27. 12. 2026). Watercolour and linocuts belong to Vhaaji only, plus its own characters since 27. 12. 2026: the wooden puppet **Dubánek** waves in the header behind the cards, with a different garland each season (`SKOLA.predmety.ptacek_*`, replaces the seasonal bird) and card pictures are watercolours standing on the line under the card heading (`SKOLA.predmety`, last two numbers = height and overhang); the kitten **Andělka** is on the news card only. The linocuts in `kresby.js` remain only for the header bullets and as a fallback. The parent dashboard date is an underlined heading that opens the calendar, with ‹ › on either side of it; Jaata has wool (`jaata-vlna.css`, pictures in `SKOLA.predmety`, `--color-action`/`--color-pop`), Maata has cut painted paper (`maata-papir.css`, the three logo leaves as the seasonal header motif, only the leaves instead of the full logo in the menu via `SKOLA.znacka`). Config lives in `src/scripts/skoly.js` (loaded right after `shared.js`), colour tokens in `src/styles/skolky.css` (loads after the skin). Use `SKOLA.nazev`, never a hardcoded "Vhaaji"; brand tints via `--tint-brand`, `--tint-green` is the "present" state. **Kouzlo lesa** (`?skolka=kouzlo`, also for the admin app) is a separate tenant: Maata's look (`vzhled`), its own data only, no mention of MaHaJa or the sister schools (`bezSester()`). **Sign-in** is `src/prihlaseni.html` (phone or e-mail + password; everyone goes straight into their highest role, `ROLE_PORADI`; other roles are one tap away in the menu footer under „Přepnout na"); demo accounts and the shared menu footer (`uctyPata()`: switch role, log out) live in `src/scripts/ucty.js`, loaded right after `skoly.js`; the signed-in person travels in `?ucet=`. The kitchen role and the admin app work across all schools and always use the shared neutral look `spolecna` (slate, cream, no pictures; `?skolka=` is ignored there); a school in a row is marked by `skolkaZn(nazev)` = dot in `--sk-*` + name. Living design system per school: `src/design-system.html?skolka=…`. The parent app loads it too since 6. 11. 2026; all its screens were reworked to the C look by 27. 11. 2026 (header controls in `.dfield`, no dot separators). The admin app loads it since 27. 12. 2026 instead of `watercolor.css`, all sections reworked. In UI text call the system "IS", never "intraweb". See design-system.md „Skin Vhaaji". Reuse existing utility classes (`.tile`, `.row`, `.pchips`, `.btn-primary`, `.modal`, …) rather than adding new ones.

Shared styles live once in `tokens/base/layout/components.css` (used by both apps). App-specific styles are in `screens-pruvodce.css` / `screens-rodic.css`. Some shared-looking classes still have per-app variants that differ visibly (font sizes, paddings) — these are catalogued in the decision-log under "Otevřená rozhodnutí" and left for a deliberate design decision; don't silently unify them.

## Commity

Pokud v tomto repozitáři vytváříš git commity, drž je **atomické** — jeden commit = jedna logická změna. Neslučuj nesouvisející úpravy (např. změnu v průvodcovské a rodičovské appce) do jednoho commitu, pokud spolu věcně nesouvisí. Commit messages anglicky, věcně.
