import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { Browser, sleep } from '../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs';

const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/';
const output = '.taste-skill/qa';
mkdirSync(output, { recursive: true });
const browser = await Browser.launch();
const checks = [];
function check(condition, message) { assert.ok(condition, message); checks.push(message); }
async function clickText(page, selector, text) {
  const found = await page.eval(({ selector, text }) => {
    const target = [...document.querySelectorAll(selector)].find(element => element.textContent.includes(text));
    if (!target) return false;
    target.click(); return true;
  }, { selector, text });
  assert.ok(found, `Control exists: ${text}`);
  await sleep(80);
}
try {
  for (const [width, height] of [[1440,900],[1280,720],[768,1024],[390,844],[320,740]]) {
    const page = await browser.newPage({ width, height, mobile: width < 600 });
    await page.goto(url, { settleMs: 800 });
    await page.eval(() => document.fonts.ready);
    const initial = await page.eval(() => ({
      title: document.title, width: innerWidth, pageWidth: document.documentElement.scrollWidth,
      font: document.fonts.check('18px "Hanken Grotesk"'),
      email: document.querySelector('.contact-button').getAttribute('href'),
      placeholderLinks: [...document.querySelectorAll('a')].filter(a => a.getAttribute('href') === '#').length,
      brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.getAttribute('href').slice(1))).length,
      longHeadings: [...document.querySelectorAll('h1,h2')].filter(e => e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).lineHeight) * 2.15).map(e => e.textContent),
    }));
    check(initial.pageWidth <= width, `No horizontal overflow at ${width}px`);
    check(initial.title === 'Mossab Id — Digital Product Builder', `Metadata at ${width}px`);
    check(initial.font, `Local font available at ${width}px`);
    check(initial.email.startsWith('mailto:idmossab@gmail.com'), `Real email action at ${width}px`);
    check(initial.placeholderLinks === 0, `No placeholder destinations at ${width}px`);
    check(initial.brokenAnchors === 0, `Internal navigation destinations exist at ${width}px`);
    check(initial.longHeadings.length === 0, `Headlines fit two lines at ${width}px: ${initial.longHeadings.join('; ')}`);
    await page.screenshot({ path: `${output}/${width}-home.jpg` });
    for (const selector of ['#projects','.analysis-section','#about','#contact']) {
      await page.eval(selector => { document.querySelector(selector).scrollIntoView({ behavior: 'instant' }); }, selector);
      await sleep(750);
      const overflow = await page.eval(() => document.documentElement.scrollWidth > innerWidth);
      check(!overflow, `No overflow in ${selector} at ${width}px`);
      await page.screenshot({ path: `${output}/${width}-${selector.replace(/[^a-z]/g,'')}.jpg` });
    }
    check(page.consoleErrors.length === 0, `No runtime exceptions at ${width}px`);
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
  const page = await browser.newPage({ width:1440, height:900 });
  await page.goto(url, { settleMs:800 });
  check(await page.eval(() => document.querySelectorAll('.console-row').length === 6), 'Initial walkthrough shows six messages');
  await clickText(page, '.walkthrough-controls button', 'Decide');
  check(await page.eval(() => document.querySelectorAll('.console-row').length === 3 && document.querySelector('.occurrence-count').textContent === '×4'), 'Grouping keeps all four repeated occurrences');
  await clickText(page, '.walkthrough-controls button', 'Test');
  check(await page.eval(() => document.querySelector('.walkthrough-copy').textContent.includes('hypothesis')), 'Test stage reports a hypothesis, not an outcome');
  await clickText(page, '.next-step', 'Back');
  check(await page.eval(() => document.querySelectorAll('.console-row').length === 6), 'Walkthrough resets to the raw view');
  await clickText(page, '.project-select', 'Wortsuche');
  await clickText(page, '.word-action', 'Reveal');
  check(await page.eval(() => document.querySelectorAll('.letter-grid .found').length === 4 && document.querySelector('.word-meaning').textContent.includes('الكلمة')), 'Word example reveals the matching word and meaning');
  await clickText(page, '.word-action', 'Reset');
  check(await page.eval(() => document.querySelectorAll('.letter-grid .found').length === 0), 'Word example resets');
  await clickText(page, '.project-select', 'Language practice');
  await clickText(page, '.word-action', 'Show');
  check(await page.eval(() => document.querySelector('.feedback-area').textContent.includes('time and place')), 'Language example reveals a concrete next action');
  await clickText(page, '.project-select', 'Smart Error');
  await clickText(page, '.project-notes summary', 'Read project notes');
  check(await page.eval(() => document.querySelector('.project-notes').open && document.querySelector('.notes-body').textContent.toLowerCase().includes('proposed test')), 'Project notes expose scope, sample decision, and limitations');
  await page.eval(() => document.querySelector('.screenshot-gallery button').click());
  await sleep(100);
  check(await page.eval(() => document.querySelector('dialog').open && document.querySelector('dialog img').complete), 'Real screenshot opens in a native modal dialog');
  await page.send('Input.dispatchKeyEvent', { type:'keyDown', key:'Escape', code:'Escape', windowsVirtualKeyCode:27 });
  await page.send('Input.dispatchKeyEvent', { type:'keyUp', key:'Escape', code:'Escape', windowsVirtualKeyCode:27 });
  await sleep(100);
  check(await page.eval(() => !document.querySelector('dialog').open && document.activeElement === document.querySelector('.screenshot-gallery button')), 'Escape closes the dialog and restores focus');
  await clickText(page, '.metric-controls button', 'Click-through');
  check(await page.eval(() => [...document.querySelectorAll('.bar-label strong')].map(e => e.textContent).join(',') === '6%,4%,5%'), 'Sample click-through rates are computed consistently');
  await clickText(page, '.metric-controls button', 'Average viewed');
  check(await page.eval(() => [...document.querySelectorAll('.bar-label strong')].map(e => e.textContent).join(',') === '42%,58%,67%'), 'Retention view uses the separate illustrative metric');
  await page.setViewport({ width:390, height:844, mobile:true });
  await page.eval(() => scrollTo({top:0,behavior:'instant'}));
  await clickText(page, '.menu-toggle', 'Menu');
  check(await page.eval(() => document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'true' && getComputedStyle(document.querySelector('nav')).display !== 'none'), 'Mobile menu exposes its expanded state');
  await page.send('Input.dispatchKeyEvent', { type:'keyDown', key:'Escape', code:'Escape', windowsVirtualKeyCode:27 });
  await page.send('Input.dispatchKeyEvent', { type:'keyUp', key:'Escape', code:'Escape', windowsVirtualKeyCode:27 });
  await sleep(100);
  check(await page.eval(() => document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false' && document.activeElement === document.querySelector('.menu-toggle')), 'Escape closes mobile navigation and restores focus');
  await clickText(page, '.menu-toggle', 'Menu');
  await clickText(page, 'nav a', 'Contact');
  await sleep(1000);
  check(await page.eval(() => location.hash === '#contact' && document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false'), 'Mobile navigation follows the target and closes');
  check(page.consoleErrors.length === 0, 'Interactive controls produce no runtime exceptions');
  const calm = await browser.newPage({ width:390, height:844, mobile:true, reducedMotion:true });
  await calm.goto(url, {settleMs:100});
  check(await calm.eval(() => matchMedia('(prefers-reduced-motion: reduce)').matches && document.getAnimations().length === 0 && getComputedStyle(document.querySelector('h1')).opacity === '1'), 'Reduced motion preserves visible content without active animations');
  await calm.screenshot({path:`${output}/390-reduced-motion.jpg`});
  writeFileSync(`${output}/checks.json`, JSON.stringify({url,checks},null,2));
  console.log(`PASS: ${checks.length} browser checks. Screenshots: ${output}`);
} finally { await browser.close(); }
