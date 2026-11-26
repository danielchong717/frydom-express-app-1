import {test,expect} from '@playwright/test';

test('retired pages redirect by language and partner support is its own complete page',async({page,request})=>{
 const redirects={'/about-us.html':'/','/en/about-us.html':'/en/','/fuwu.html':'/support.html'};
 for(const [from,to] of Object.entries(redirects)){
  const response=await request.get(from,{maxRedirects:0});expect(response.status()).toBe(301);expect(response.headers()['location']).toBe(to);
 }
 for(const prefix of ['','/en']){
  await page.goto(prefix+'/support.html');
  await expect(page.locator('h1')).toHaveCount(1);await expect(page.locator('#partner-support .support-detail')).toHaveCount(5);
  await page.goto(prefix+'/franchise.html');
  await expect(page.locator('#partner-support')).toHaveCount(0);await expect(page.locator('#franchise-inquiry')).toHaveCount(1);
  await expect(page.locator('.partner-index a[href$="support.html"]')).toHaveCount(1);
  await expect(page.locator('a[href*="about-us.html"], a[href$="fuwu.html"]')).toHaveCount(0);
 }
});

test('reference palette, three-column offers and preserved detail navigation',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/en/offers.html');await page.evaluate(()=>document.fonts.ready);
 expect(await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgb(249, 236, 210)');
 const cards=await page.locator('.offer-poster').all();const boxes=await Promise.all(cards.map(c=>c.boundingBox()));
 expect(boxes).toHaveLength(3);for(const b of boxes)expect(Math.abs(b.y-boxes[0].y)).toBeLessThan(2);
 expect(boxes[1].x).toBeGreaterThan(boxes[0].x+boxes[0].width);
 await page.locator('.offer-poster[href="/en/staff-offer.html"]').click();await expect(page.locator('.poster-page img')).toHaveCount(1);
 await expect(page.locator('.poster-page').first()).toHaveAttribute('href','/assets/posters/staff-offer-combined.pdf#page=1');
});

test('header shows Menu, Offers, Locations and Order direct pickup',async({page})=>{
 await page.goto('/en/menu.html');
 await expect(page.locator('.desktop-nav > a')).toHaveCount(4);
 await expect(page.locator('.desktop-nav > a .nav-label')).toHaveText(['Menu','Offers','Locations','Order direct pickup']);
 const pickup=page.locator('.desktop-nav > a.nav-pickup');
 await expect(pickup).toHaveAttribute('href',/pos\.chowbus\.com\/online-ordering\/store\/Frydom-Express-Brooklyn/);
 await expect(pickup).toHaveAttribute('target','_blank');
 await page.goto('/menu.html');await expect(page.locator('.desktop-nav > a .nav-label')).toHaveText(['菜单','新品与优惠','门店','官网自取点餐']);
});

test('mobile full-screen navigation closes accessibly and cards stack',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/offers.html');
 await page.locator('#mobile-navigation summary').click();
 await expect(page.locator('main')).toHaveAttribute('inert','');await expect(page.locator('html')).toHaveClass(/nav-open/);
 await expect(page.locator('#mobile-navigation nav')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.locator('main')).not.toHaveAttribute('inert','');
 await expect(page.locator('#mobile-navigation summary')).toBeFocused();
 const boxes=await Promise.all((await page.locator('.offer-poster').all()).map(c=>c.boundingBox()));
 expect(boxes[1].y).toBeGreaterThan(boxes[0].y+boxes[0].height);
});

test('menu categories remain below the sticky header',async({page})=>{
 for(const width of [390,1024,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/en/menu.html');await page.evaluate(()=>document.fonts.ready);
  await page.locator('#wings').evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
  await expect.poll(()=>page.evaluate(()=>Math.abs(document.querySelector('.category-nav').getBoundingClientRect().top-document.querySelector('#site-header').getBoundingClientRect().bottom))).toBeLessThan(2);
 }
});

test('menu product details work with keyboard without JavaScript and keep prices visible',async({browser,baseURL})=>{
 const context=await browser.newContext({baseURL,javaScriptEnabled:false,reducedMotion:'reduce'});
 const page=await context.newPage();
 for(const width of [390,1440])for(const prefix of ['','/en']){
  await page.setViewportSize({width,height:900});await page.goto(prefix+'/menu.html');
  await expect(page.locator('.menu-product')).toHaveCount(35);
  const card=page.locator('#burgers-wraps .menu-product').first();
  const details=card.locator('details'),control=details.locator('summary');
  const price=card.locator('.price-amount').first(),originalPrice=await price.innerText();
  await expect(details.locator('.product-detail-copy')).toBeHidden();
  await control.focus();await page.keyboard.press('Enter');
  await expect(details).toHaveAttribute('open','');
  await expect(details.locator('.item-description')).toBeVisible();
  await expect(price).toBeVisible();await expect(price).toHaveText(originalPrice);
  const box=await card.boundingBox(),button=await control.boundingBox();
  expect(button.x).toBeGreaterThanOrEqual(box.x);expect(button.x+button.width).toBeLessThanOrEqual(box.x+box.width);
  expect(button.y).toBeGreaterThanOrEqual(box.y);expect(button.y+button.height).toBeLessThanOrEqual(box.y+box.height);
  await page.keyboard.press('Enter');await expect(details.locator('.product-detail-copy')).toBeHidden();
 }
 await context.close();
});
