import { chromium } from 'playwright'

const browser = await chromium.launch()
for (const width of [360, 390, 768, 1440, 3840]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  const audit = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    headings: document.querySelectorAll('h1,h2').length,
    rows: document.querySelectorAll('.row').length,
    certButtons: document.querySelectorAll('#certificates button').length,
    musicDisabled: document.querySelector('.music-controls button')?.disabled,
    songNote: document.querySelector('.song-note')?.textContent?.trim(),
    githubLinks: Array.from(document.querySelectorAll('a')).filter((a) => a.href.includes('github.com/Anaj1nas')).length,
    linkedin: document.body.innerText.toLowerCase().includes('linkedin'),
    ec: /e-cell|entrepreneurship/i.test(document.body.innerText),
    film: /a short film|story\.mp4/i.test(document.body.innerText),
    phone: /\b\d{10}\b/.test(document.body.innerText),
    tel: document.querySelectorAll('a[href^="tel:"]').length,
  }))
  console.log(width, JSON.stringify(audit))
  await page.close()
}
await browser.close()
