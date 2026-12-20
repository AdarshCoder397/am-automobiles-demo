import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import sharp from 'sharp'
import fs from 'node:fs'
const browser = await chromium.launch({ channel: 'chrome' })
const ctx = await browser.newContext({ reducedMotion: 'reduce' })
const p = await ctx.newPage(),
  issues = []
const dir = 'docs/screenshots/'
fs.mkdirSync(dir, { recursive: true })
p.on('pageerror', (e) => issues.push(e.message))
p.on('console', (m) => {
  if (m.type() === 'error') issues.push(m.text())
})
await p.addInitScript(() => {
  window.shift = 0
  new PerformanceObserver((l) =>
    l.getEntries().forEach((e) => {
      if (!e.hadRecentInput) window.shift += e.value
    }),
  ).observe({ type: 'layout-shift', buffered: true })
  new PerformanceObserver((l) => (window.lcp = l.getEntries().at(-1).startTime)).observe({
    type: 'largest-contentful-paint',
    buffered: true,
  })
})
const pages = [
  '',
  'about',
  'capabilities',
  'catalogue',
  'catalogue/school-bus',
  'catalogue/cash-van',
  'projects',
  'compare',
  'request-quote',
  'contact',
  'missing',
]
for (const route of pages) {
  if (route === 'compare')
    await p.evaluate(() =>
      localStorage.setItem(
        'am-compare',
        JSON.stringify(['school-bus', 'water-tanker', 'mobile-workshop-van']),
      ),
    )
  await p.goto('http://127.0.0.1:4173/' + route)
  await p.locator('h1').first().waitFor({ timeout: 3000 })
  await p.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images]
        .filter((x) => !x.closest('dialog'))
        .map((x) => {
          x.loading = 'eager'
          return x.decode()
        }),
    )
  })
  for (const width of [1440, 390, 320, 360, 430, 768, 1024, 1280, 1920, 2560]) {
    await p.setViewportSize({ width, height: width <= 430 ? 844 : 960 })
    if (width === 390) {
      const mobile = await new AxeBuilder({ page: p }).analyze()
      for (const v of mobile.violations) issues.push([route, 'mobile', v.id, v.nodes[0].target])
    }
    const diff = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (diff > 0) issues.push([route, width, diff])
    if ([1440, 390].includes(width) || (!route && [320, 768, 1024, 2560].includes(width))) {
      let name = (route.replace('/', '-') || 'home') + '-' + width
      await p.setViewportSize({
        width,
        height: await p.evaluate(() => document.documentElement.scrollHeight),
      })
      await p.waitForTimeout(150)
      const img = await p.screenshot({ fullPage: false, path: dir + name + '.jpg', quality: 88 })
      await sharp(img)
        .resize(width === 390 ? 180 : 360)
        .png()
        .toFile('/tmp/' + name + '.png')
      if (!route && width === 1440)
        console.log('Local lab', await p.evaluate(() => [window.lcp, window.shift]))
    }
  }
  const results = await new AxeBuilder({ page: p }).analyze()
  for (const v of results.violations)
    issues.push([route, v.id, v.nodes.map((n) => n.target).slice(0, 4)])
  console.log(route, JSON.stringify(issues))
}
await browser.close()
if (issues.length) process.exitCode = 1
