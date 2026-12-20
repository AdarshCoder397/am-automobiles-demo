import assert from 'node:assert/strict'
import { chromium, webkit } from 'playwright'

const origin = 'http://127.0.0.1:4173'
const browser = process.env.WEBKIT ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
const context = await browser.newContext({
  baseURL: origin,
  viewport: { width: 1440, height: 960 },
  hasTouch: true,
})
const page = await context.newPage()
const errors = []
page.setDefaultTimeout(4000)
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(r.url())
})
await context.route('**/*', (route) => {
  const r = route.request()
  if (r.method() !== 'GET' || new URL(r.url()).origin !== origin) {
    errors.push('Blocked ' + r.method() + ' ' + r.url())
    return route.abort()
  }
  return route.continue()
})
const main = page.locator('main')
const button = (name) => page.getByRole('button', { name, exact: true })
const click = async (name) => {
  await button(name).click()
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  )
}
const box = (name) => page.getByRole('checkbox', { name, exact: true })
const link = (name) => main.getByRole('link', { name, exact: true })
const field = (name) => main.getByLabel(name)
const go = async (path) => {
  await page.goto(path)
  await main.locator('h1').waitFor()
  assert.doesNotMatch(await main.innerText(), /Page unavailable/)
}
const next = () => click('Continue')
try {
  console.log(browser.browserType().name(), browser.version())
  const routes = new Set(['/'])
  const linked = new Set()
  if (!process.env.FAST)
    for (const path of routes) {
      await go(path)
      assert.doesNotMatch(await main.innerText(), /Off the route/)
      assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/i)
      for (const href of await page
        .locator('a')
        .evaluateAll((items) => items.map((item) => item.href))) {
        const url = new URL(href)
        assert.equal(url.origin, origin)
        linked.add(href)
        routes.add(url.pathname)
      }
      await page.evaluate(() =>
        Promise.all(
          [...document.images].map((i) => {
            i.loading = 'eager'
            return i.decode()
          }),
        ),
      )
    }
  console.log(routes.size, 'routes checked from', linked.size, 'distinct links')
  if (!process.env.FAST) assert.equal([...routes].filter((r) => r.startsWith('/catalogue/')).length, 13)
  for (const path of ['/bad-route', '/catalogue/bad-slug']) {
    await go(path)
    assert.match(await main.innerText(), /Off the route/)
  }
  await go('/')
  const image = main.locator('img').first()
  const first = await image.getAttribute('src')
  await click('Next vehicle')
  assert.notEqual(await image.getAttribute('src'), first)
  await click('Previous vehicle')
  assert.equal(await image.getAttribute('src'), first)
  await click('Catalogue menu')
  await page.locator('header').getByText('Passenger transport', { exact: true }).click()
  const rows = page.locator('.ct-list article')
  await rows.first().waitFor()
  assert.equal(await rows.count(), 2)
  await field('Application').selectOption('School transport')
  await field('Search').fill('interior')
  await page.waitForURL('**/*q=interior')
  assert.equal(await rows.count(), 1)
  const filtered = page.url()
  await link('School bus interior').click()
  await main.getByRole('heading', { name: 'School bus interior', exact: true }).waitFor()
  await page.goBack()
  assert.equal(page.url(), filtered)
  assert.equal(await rows.count(), 1)
  await page.goForward()
  await click('Add to enquiry')
  await box('School bus interior').waitFor()
  assert(await box('School bus interior').isChecked())
  await next()
  assert.equal(await field('Existing chassis').count(), 0)
  assert.equal(await field('Interior requirements').count(), 1)
  await click('Back')
  await click('Clear draft')
  await next()
  await main.getByRole('alert').waitFor()
  await go(filtered)
  await field('Search').fill('not found')
  await main.getByText('No vehicles found').waitFor()
  assert.equal(await rows.count(), 0)
  await click('Clear filters')
  assert.equal(await rows.count(), 13)
  await field('Sort by').selectOption('asc')
  await page.waitForURL('**/catalogue?sort=asc')
  const names = await rows.locator('h2').allInnerTexts()
  assert.deepEqual(
    names,
    [...names].sort((a, b) => a.localeCompare(b)),
  )
  await click('Clear filters')
  console.log('Navigation, catalogue and quote entry passed')

  for (const name of ['School bus', 'Water tanker', 'Cash van']) await box('Compare ' + name).check()
  assert(await box('Compare Ambulance').isDisabled())
  await page.reload()
  await link('Compare (3/3)').click()
  await button('Remove Cash van').waitFor()
  assert.equal(await main.locator('th').count(), 3)
  assert.equal(await field('Replace Cash van').locator('option[value="school-bus"]').count(), 0)
  await field('Replace Cash van').selectOption('ambulance')
  await click('Remove Ambulance')
  await field('Add vehicle').selectOption('mobile-hospital')
  await click('Clear comparison')
  assert.equal(await main.locator('th').count(), 0)
  for (const id of ['school-bus', 'water-tanker']) await field('Add vehicle').selectOption(id)
  await click('Add selection to enquiry')
  await page.waitForURL('**/request-quote')
  await page.reload()
  await box('School bus').waitFor()
  assert.equal(await main.locator('input:checked').count(), 2)
  assert(await box('Water tanker').isChecked())
  await next()
  await field('Quantity').fill('0')
  await next()
  assert.equal(await main.locator('[aria-invalid=true]').count(), 2)
  await field('Quantity').fill('3')
  await field('Intended application').fill('Sample school fleet')
  await field('Existing chassis').selectOption('Needed')
  await next()
  await field('Email address').fill('invalid')
  await field('Phone number').fill('invalid')
  await next()
  assert.equal(await main.locator('[aria-invalid=true]').count(), 4)
  for (const [key, val] of Object.entries({
    'Full name': 'Test User',
    'Phone number': '0000000000',
    'Email address': 'sample@example.com',
    City: 'Sample City',
  }))
    await field(key).fill(val)
  await next()
  await click('Edit requirements')
  assert.equal(await field('Quantity').inputValue(), '3')
  await field('Quantity').fill('4')
  await next()
  assert.equal(await field('City').inputValue(), 'Sample City')
  await next()
  const summary = await main.locator('form').innerText()
  for (const val of [
    'School bus',
    'Water tanker',
    'Sample school fleet',
    '4',
    'Needed',
    'Test User',
    'sample@example.com',
  ])
    assert(summary.includes(val), val)
  await field('Simulate a failure').check()
  await click('Complete demo')
  assert(await main.locator('[type=submit]').isDisabled())
  await click('Retry')
  await click('Review enquiry')
  await click('Start a new enquiry')
  assert.equal(await main.locator('input:checked').count(), 0)
  assert(!JSON.stringify(await context.storageState()).includes('sample@example.com'))
  console.log('Comparison, persistence, validation, edit, failure and recovery passed')

  await go('/projects')
  await click('Interiors')
  const opener = button('Enlarge School bus interior')
  await opener.click()
  const dialog = page.getByRole('dialog')
  await page.keyboard.press('ArrowRight')
  assert.match(await dialog.innerText(), /2 \/ 2.*Ambulance interior/)
  await page.keyboard.press('ArrowLeft')
  assert.match(await dialog.innerText(), /1 \/ 2.*School bus interior/)
  await page.keyboard.press('Escape')
  assert(await opener.evaluate((el) => document.activeElement === el))
  await page.setViewportSize({ width: 390, height: 844 })
  await button('Open menu').tap()
  await button('Close menu').tap()
  await button('Open menu').tap()
  await dialog.getByText('Projects', { exact: true }).tap()
  await dialog.waitFor({ state: 'hidden' })
  await button('Enlarge School bus').tap()
  await button('Next image').tap()
  assert.match(await dialog.innerText(), /2 \/ 5/)
  await button('Close viewer').tap()
  console.log('Gallery, focus restoration and mobile menu passed')
  await go('/contact')
  await click('Complete demo')
  assert.equal(await main.locator('[aria-invalid=true]').count(), 3)
  await field('Full name').fill('Test User')
  await field('Email address').fill('sample@example.com')
  await field('Enquiry').fill('Sample enquiry')
  await click('Complete demo')
  await click('New enquiry')
  assert.equal(await field('Full name').inputValue(), '')
  assert.deepEqual(errors, [])
  console.log('Contact, network isolation and browser errors passed')
} finally {
  if (errors.length) console.error(errors)
  await browser.close()
}
