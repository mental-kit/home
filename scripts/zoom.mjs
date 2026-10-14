import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const url = process.argv[2] || 'http://localhost:4321'
mkdirSync('.visual', { recursive: true })
const browser = await chromium.launch()

async function ctxFor({ w = 1280, h = 800, dark = false } = {}) {
  return browser.newContext({
    viewport: { width: w, height: h },
    colorScheme: dark ? 'dark' : 'light',
    reducedMotion: 'reduce',
    deviceScaleFactor: 2,
  })
}

async function shootSel(name, opts, selector, { pad = 0 } = {}) {
  const ctx = await ctxFor(opts)
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  const el = await page.$(selector)
  if (!el) { console.log(`MISS ${name}: ${selector}`); await ctx.close(); return }
  await el.scrollIntoViewIfNeeded()
  if (pad) {
    const b = await el.boundingBox()
    await page.screenshot({ path: `.visual/${name}.png`, clip: {
      x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad),
      width: b.width + pad * 2, height: b.height + pad * 2,
    }})
  } else {
    await el.screenshot({ path: `.visual/${name}.png` })
  }
  await ctx.close()
  console.log(`ok ${name}`)
}

// h1 (parité des deux lignes, poids)
await shootSel('z-h1-light', { dark: false }, '.hero__title', { pad: 12 })
await shootSel('z-h1-dark',  { dark: true  }, '.hero__title', { pad: 12 })

// index complet (médaillons)
await shootSel('z-index-light', { dark: false }, '.index__list')
await shootSel('z-index-dark',  { dark: true  }, '.index__list')

// médaillon wiki isolé (2e ligne) clair + dark
await shootSel('z-wiki-med-light', { dark: false }, '.index__row:nth-child(2) svg', { pad: 8 })
await shootSel('z-wiki-med-dark',  { dark: true  }, '.index__row:nth-child(2) svg', { pad: 8 })
// médaillon brise-glace pour comparaison
await shootSel('z-bg-med-light', { dark: false }, '.index__row:nth-child(1) svg', { pad: 8 })

// visage clair + dark
await shootSel('z-face-light', { dark: false }, '.why__face', { pad: 8 })
await shootSel('z-face-dark',  { dark: true  }, '.why__face', { pad: 8 })

// focus clavier : tab jusqu'à la 1re ligne-lien
{
  const ctx = await ctxFor({ dark: false })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  // logo(1) -> code source? l'ordre DOM: logo, puis liens index. Tabuler plusieurs fois.
  for (let i = 0; i < 3; i++) await page.keyboard.press('Tab')
  const active = await page.evaluate(() => {
    const a = document.activeElement
    return a ? (a.className || a.tagName) + ' :: ' + (a.textContent||'').trim().slice(0,30) : 'none'
  })
  console.log('focus après 3 Tab =', active)
  const row = await page.$('.index__row:nth-child(1) .index__row-inner')
  await row.focus()
  await row.scrollIntoViewIfNeeded()
  const b = await row.boundingBox()
  await page.screenshot({ path: '.visual/z-focus.png', clip: {
    x: Math.max(0,b.x-14), y: Math.max(0,b.y-14), width: b.width+28, height: b.height+28,
  }})
  await ctx.close()
  console.log('ok z-focus')
}

await browser.close()
console.log('done')
