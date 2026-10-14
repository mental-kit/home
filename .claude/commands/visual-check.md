---
description: Audit visuel de la landing MentalKit contre la charte (desktop/mobile, clair/sombre)
argument-hint: "[url] [scope: full|mobile|dark]"
# allowed-tools: décommente/adapte selon ton setup de capture d'écran
#   (Playwright MCP, navigateur intégré, ou le script scripts/screenshot.mjs ci-dessous)
---

# /visual-check — audit visuel de la landing

Tu es un **relecteur design adverse**. Ton hypothèse de départ : *quelque chose cloche*.
Tu ne valides un point qu'avec une preuve visuelle à l'appui. Un « ça a l'air bien » n'est
pas un verdict.

## Portée

Ce test ne juge que ce qui se **voit**. Ce qui est vérifiable par script est déjà garanti
par `.claude/hooks/no-third-party.sh` et `scripts/check-build.sh` (présence du 3114,
absence de tiers, un seul `<h1>`) — **ne le re-teste pas ici**, concentre-toi sur le rendu.

Source de vérité des valeurs exactes (couleurs, tailles, espacements) :
`docs/design-mentalkit.md`. Ne réénonce pas les chiffres, va les y lire si un doute
quantitatif apparaît.

## 1. Préparer

- Si aucun serveur ne tourne : `npm run build && npm run preview` (ou `npm run dev`).
- URL cible : `$1` si fournie, sinon l'URL du preview local.

## 2. Capturer

Prendre des captures **pleine page** pour chaque combinaison ci-dessous. Si `$2` vaut
`mobile` ou `dark`, restreindre en conséquence ; sinon, les quatre.

| Viewport | Largeur | Schéma |
|---|---|---|
| Desktop | 1280×800 | clair |
| Desktop | 1280×800 | sombre (`prefers-color-scheme: dark`) |
| Mobile  | 390×844  | clair |
| Mobile  | 390×844  | sombre |

Inspecter chaque section (hero, index, bandeau sable, « ce qui ne changera pas »,
avertissement + crise, footer) — au besoin, zoomer sur une zone plutôt que juger la
vignette pleine page.

## 3. Vérifier — checklist visuelle

Pour **chaque** point : verdict `PASS` / `FAIL` / `⚠` + la capture qui le prouve + une
phrase de justification.

### Identité & hiérarchie
1. **h1 en weight 500, pas 400.** Les fûts de la serif ne doivent pas sembler reculer
   dans le fond. **Les deux lignes du h1 (droite + italique brique) ont la même présence
   visuelle.** C'est le piège n°1 — regarde-le en premier.
2. **La chaleur vient du dessin, pas de la couleur partout.** La couleur est concentrée
   dans les illustrations et quelques accents ; le reste est encre sur papier. Si tout
   est teinté et que la hiérarchie s'aplatit → FAIL.
3. **Papier ivoire chaud**, pas une crème gris-vert. Le fond ne doit pas tirer au vert.

### Index des outils
4. **Filets horizontaux, PAS de cartes.** Aucune carte blanche à coins arrondis avec
   ombre. Une ombre portée ou un bloc arrondi sur une ligne d'outil = FAIL immédiat.
5. **Médaillons corrects par outil** : Brise-Glace → forêt, Wiki → prune,
   RétaPhilo → brique, NutriGuide → ocre. Un accent mal attribué → FAIL.
6. **Apps `status: 'soon'`** : médaillon gris neutre, texte atténué, **aucune affordance
   de lien** (pas de soulignement/flèche au survol), mention `Bientôt`.
7. **Aucun emoji** nulle part (les SVG les remplacent).

### Illustrations
8. **Présentes et au bon style** : trait ~2px, formes organiques légèrement irrégulières,
   2–3 couleurs max, **aucun dégradé, aucune ombre**. Des icônes géométriques parfaites
   ou plates → FAIL (on retombe dans le template).
9. **Le visage** de la section « Pourquoi ces outils existent » porte bien une présence
   humaine (sourcils, sourire discret, deux points ocre).

### Crise & posture
10. **Encart crise en fin de flux**, pas un bandeau saturé collant en tête. Le `3114` est
    lisible, en brique, mis en avant sans dramatiser.
11. **Aucun témoignage / social proof inventé, aucune promesse thérapeutique** visible.

### Modes & responsive
12. **Le mode clair est le défaut.** La page ne doit pas s'ouvrir en sombre.
13. **Dark mode** : contraste tenu, et **fonds de médaillons re-dérivés** en teintes
    sombres désaturées — pas les pâles du mode clair posés sur fond sombre (piège n°2).
14. **Mobile** : pas de débordement horizontal, index lisible, **cibles tactiles ≥ 44px**
    sur les lignes-liens, le h1 mobile (30px) reste dominant.
15. **Focus clavier visible** sur les lignes-liens (tabule et vérifie l'anneau de focus).

### Rythme
16. Espacement conforme au rythme de la charte (respiration entre sections, padding
    hero/index/bandeau) — cf. `docs/design-mentalkit.md` si un écart saute aux yeux.

## 4. Rendre le verdict

Produire un tableau `# | Point | Verdict | Preuve | Note`, puis une section
**« À corriger »** ne listant que les `FAIL` et `⚠`, du plus grave au plus léger.

**Ne déclare pas la page conforme, et n'ouvre pas de PR, tant qu'un seul non-négociable
visuel (points 1, 2, 4, 10, 12, 14) est en `FAIL`.** Si tu corriges, relance `/visual-check`
sur les captures régénérées — un verdict ne vaut que sur le rendu courant.

---

## Annexe — capture sans outil dédié

Si aucun outil de navigateur n'est disponible dans la session, générer les captures avec
Playwright en dépendance de dev éphémère (jamais expédiée au client) :

```bash
npx --yes playwright@latest install chromium
node scripts/screenshot.mjs "$URL"   # écrit .visual/<viewport>-<scheme>.png
```

Exemple minimal de `scripts/screenshot.mjs` à créer si besoin :

```js
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const url = process.argv[2] || 'http://localhost:4321'
const shots = [
  { name: 'desktop-light', w: 1280, h: 800, dark: false },
  { name: 'desktop-dark',  w: 1280, h: 800, dark: true  },
  { name: 'mobile-light',  w: 390,  h: 844, dark: false },
  { name: 'mobile-dark',   w: 390,  h: 844, dark: true  },
]
mkdirSync('.visual', { recursive: true })
const browser = await chromium.launch()
for (const s of shots) {
  const ctx = await browser.newContext({
    viewport: { width: s.w, height: s.h },
    colorScheme: s.dark ? 'dark' : 'light',
    reducedMotion: 'reduce',
  })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.screenshot({ path: `.visual/${s.name}.png`, fullPage: true })
  await ctx.close()
}
await browser.close()
```

> Ajouter `.visual/` au `.gitignore` : ce sont des artefacts de contrôle, pas du code.
