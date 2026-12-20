import { chromium } from 'playwright'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push(e.message))
await page.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(6000)

const state = await page.evaluate(() => {
  const btn = document.querySelector('.music-controls button')
  return {
    certButtons: document.querySelectorAll('#certificates button').length,
    topperRow: document.querySelector('#certificates button:last-child')?.innerText.replace(/\n/g, ' | '),
    educationNote: document.querySelector('#education .row:last-child .row-note')?.textContent,
    startTodoVisible: document.body.innerText.includes('Start year: TODO'),
    songNote: document.querySelector('.song-note')?.textContent ?? null,
    musicDisabled: btn?.disabled,
    musicLabel: btn?.getAttribute('aria-label'),
    youtubeScript: !!document.querySelector('script[src*="youtube.com/iframe_api"]'),
    ytReady: !!window.YT?.Player,
  }
})
console.log('state:', JSON.stringify(state, null, 2))

const certImage = await page.evaluate(async () => {
  const res = await fetch('./certs/topper.webp')
  return { ok: res.ok, type: res.headers.get('content-type'), bytes: (await res.blob()).size }
})
console.log('topper.webp:', JSON.stringify(certImage))

await page.locator('#certificates button').last().click()
console.log('lightbox:', JSON.stringify(await page.evaluate(() => {
  const img = document.querySelector('.lightbox img')
  return { open: !!img, src: img?.getAttribute('src'), alt: img?.getAttribute('alt'), caption: document.querySelector('.lightbox-caption p')?.textContent }
})))
await page.keyboard.press('Escape')

await page.locator('#finale').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
const play = page.locator('.music-controls button')
await play.click()
console.log('after click:', JSON.stringify(await page.evaluate(() => ({
  disabled: document.querySelector('.music-controls button').disabled,
  label: document.querySelector('.music-controls button').getAttribute('aria-label'),
  status: document.querySelector('.music-controls span:last-child')?.textContent,
  iframes: document.querySelectorAll('iframe').length,
  iframeSrc: document.querySelector('iframe')?.getAttribute('src') ?? null,
}))))

console.log('errors:', errors.length ? errors.join(' | ') : 'none')
await browser.close()
