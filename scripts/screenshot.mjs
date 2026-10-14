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
    deviceScaleFactor: 2,
  })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  // pleine page
  await page.screenshot({ path: `.visual/${s.name}.png`, fullPage: true })
  await ctx.close()
  console.log(`ok ${s.name}`)
}

await browser.close()
console.log('done')
