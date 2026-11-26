import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
const data=JSON.parse(await readFile('src/data/site.json','utf8'));

/* Home page: ordering, catering dialog, collabs, FAQ. Catering and collab forms fall back to a
   prefilled email while no endpoint is configured; the test reads the prepared mailto URL from the
   form's inquiry:mailto event. */
const captureMailto=async page=>{
  await page.addInitScript(()=>document.addEventListener('inquiry:mailto',e=>{window.__mailto=e.detail.url;}));
};

for(const prefix of ['/en','']){
 test(`home hero orders, catering dialog and FAQ ${prefix||'zh'}`,async({page})=>{
  await captureMailto(page);
  await page.goto(prefix+'/');await page.locator('.popup-close').click();
  const platforms=data.ordering.platforms.filter(p=>p.href);
  await expect(page.locator('.home-order .order-platform')).toHaveCount(platforms.length);
  for(const a of await page.locator('.home-order a[target="_blank"]').all())await expect(a).toHaveAttribute('rel',/noopener/);
  // Catering opens in a dialog; required fields are checked before anything leaves the page.
  await page.locator('.home-order .order-catering').click();
  const dialog=page.locator('#catering-dialog');await expect(dialog).toBeVisible();
  await dialog.locator('.inquiry-submit').click();
  await expect(dialog.locator('#catering-name')).toHaveAttribute('aria-invalid','true');
  await expect(dialog.locator('#catering-name')).toBeFocused();
  await dialog.locator('#catering-name').fill('Test Person');await dialog.locator('#catering-phone').fill('718-555-0100');
  await dialog.locator('#catering-event_date').fill('2026-12-20');await dialog.locator('#catering-headcount').fill('30');
  await dialog.locator('.inquiry-submit').click();
  await expect(dialog.locator('.inquiry-status')).toHaveAttribute('data-state','info');
  const mailto=await page.evaluate(()=>window.__mailto);
  expect(mailto).toMatch(/^mailto:info@frydomexpress\.com\?subject=/);expect(decodeURIComponent(mailto)).toContain('Test Person');expect(decodeURIComponent(mailto)).toContain('30');
  await dialog.locator('[data-close-dialog]').click();await expect(dialog).toBeHidden();
  // Collabs gallery and its call to action.
  await expect(page.locator('.collab-card:not(.collab-cta)')).toHaveCount(data.collabs.length);
  await expect(page.locator('.collab-head a')).toHaveAttribute('href',prefix+'/collaborate.html');
  // FAQ shown on the page matches the FAQPage JSON-LD.
  const graph=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
  const faq=graph.find(n=>n['@type']==='FAQPage');
  await expect(page.locator('#faq details summary')).toHaveText(faq.mainEntity.map(q=>q.name));
 });
}

test('collab request form validates and prepares the email',async({page})=>{
 await captureMailto(page);
 await page.goto('/en/collaborate.html');
 const form=page.locator('#collaborate-form');
 await form.locator('.inquiry-submit').click();
 for(const name of ['name','email','handle','idea'])await expect(form.locator('#collaborate-'+name)).toHaveAttribute('aria-invalid','true');
 await form.locator('#collaborate-name').fill('Creator');await form.locator('#collaborate-email').fill('not-an-email');
 await form.locator('#collaborate-handle').fill('@creator');await form.locator('#collaborate-idea').fill('A wings taste test reel');
 await form.locator('.inquiry-submit').click();await expect(form.locator('#collaborate-email')).toHaveAttribute('aria-invalid','true');
 await form.locator('#collaborate-email').fill('creator@example.com');await form.locator('.inquiry-submit').click();
 expect(decodeURIComponent(await page.evaluate(()=>window.__mailto))).toContain('@creator');
});

test('AI search brief and crawler rules are served',async({request})=>{
 const llms=await request.get('/llms.txt');expect(llms.status()).toBe(200);
 const text=await llms.text();expect(text).toContain('# Frydom Express');expect(text).toContain('781 61st St');expect(text).toContain('## FAQ');
 const robots=await(await request.get('/robots.txt')).text();expect(robots).toContain('User-agent: OAI-SearchBot');expect(robots).toContain('/llms.txt');
});
