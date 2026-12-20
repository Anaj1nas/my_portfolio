import { chromium } from 'playwright'

const browser = await chromium.launch()

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(300)

const read = () => page.evaluate(() => {
  const b = document.querySelector('.butterfly')
  const layer = document.querySelector('.butterfly-layer')
  const r = b.getBoundingClientRect()
  const cs = getComputedStyle(b)
  return {
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    motion: b.dataset.motionPath,
    center: [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)],
    size: [r.width, r.height],
    opacity: cs.opacity,
    display: cs.display,
    transform: cs.transform,
    layerZ: getComputedStyle(layer).zIndex,
    shellZ: getComputedStyle(document.querySelector('.app-shell')).zIndex,
    dashoffset: getComputedStyle(document.querySelector('.vine-path')).strokeDashoffset,
  }
})

console.log('normal initial:', JSON.stringify(await read()))
const samples = []
for (const progress of [0, 0.2, 0.4, 0.6, 0.8, 1]) {
  await page.evaluate((p) => {
    const max = document.body.scrollHeight - window.innerHeight
    window.scrollTo({ top: max * p, behavior: 'instant' })
  }, progress)
  await page.waitForTimeout(350)
  samples.push({ progress, ...(await read()) })
}
console.table(samples.map((s) => ({ progress: s.progress, center: s.center.join(','), dashoffset: s.dashoffset })))
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
await page.waitForTimeout(350)
await page.screenshot({ path: 'screenshots/butterfly-top.png' })
console.log('normal errors:', errors.length ? errors.join(' | ') : 'none')

const reducedPage = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
await reducedPage.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await reducedPage.waitForTimeout(300)
console.log('reduced initial:', JSON.stringify(await reducedPage.evaluate(() => {
  const b = document.querySelector('.butterfly')
  const r = b.getBoundingClientRect()
  return {
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    motion: b.dataset.motionPath,
    display: getComputedStyle(b).display,
    center: [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)],
    size: [r.width, r.height],
  }
})))

await browser.close()
