import { chromium } from 'playwright'

const sizes = [
  { width: 390, height: 844, name: 'mobile' },
  { width: 1440, height: 900, name: 'desktop' },
]

const browser = await chromium.launch()
for (const size of sizes) {
  const page = await browser.newPage({ viewport: { width: size.width, height: size.height } })
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await page.screenshot({ path: `screenshots/${size.name}-top.png` })
  await page.locator('#yaadein-showcase').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await page.screenshot({ path: `screenshots/${size.name}-showcase.png` })
  await page.locator('#finale').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await page.screenshot({ path: `screenshots/${size.name}-finale.png` })
  console.log(size.name, 'errors:', errors.length ? errors.join(' | ') : 'none')
  await page.close()
}
await browser.close()
