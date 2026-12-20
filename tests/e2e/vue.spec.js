import {test, expect} from '@playwright/test';

const openVue = async (page) => {
  await page.goto('index.html');
  await page.getByRole('group', {name: '과목'}).getByRole('button', {name: /^Vue/}).click();
};
const attempts = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('algorithm-notes:v1')).attempts);

test('the Vue track shows three exam cards with 21, 9 and 2 questions', async ({page}) => {
  await openVue(page);
  await expect(page).toHaveURL(/track=vue/);
  await expect(page.locator('.exam-card')).toHaveCount(3);
  for (const id of ['vue-01', 'vue-02', 'vue-03']) await expect(page.locator('#mode-' + id)).toBeVisible();
  for (const types of await page.locator('.exam-card .card-types').allInnerTexts()) {
    expect(types).toMatch(/객관식\s*21/);
    expect(types).toMatch(/단답형\s*9/);
    expect(types).toMatch(/서술형\s*2/);
  }
  await expect(page.locator('.hero-stats')).toHaveText(/96문항\s*3회차/);
  await expect(page.locator('.topic-links a')).toHaveCount(8);
});

test('the first question of every Vue exam renders without script errors or broken text', async ({page}) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const id of ['vue-01', 'vue-02', 'vue-03']) {
    await page.goto('pages/quiz.html?exam=' + id + '&mode=study&minutes=0&new=1');
    await expect(page.locator('.choice')).toHaveCount(4);
    expect(await page.locator('body').innerText()).not.toContain('�');
  }
  expect(errors).toEqual([]);
});

for (const id of ['vue-01', 'vue-02', 'vue-03']) {
  for (const [label, width, height] of [['360px phone', 360, 780], ['desktop', 1280, 800]]) {
    test(`all 32 questions of ${id} fit a ${label} screen with their code`, async ({page}) => {
      await page.setViewportSize({width, height});
      await page.goto('pages/quiz.html?exam=' + id + '&mode=study&minutes=0&new=1');
      const nav = page.locator('.question-nav button');
      await expect(nav).toHaveCount(32);
      let snippets = 0;
      for (let i = 0; i < 32; i++) {
        await nav.nth(i).click();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id} question ${i + 1} page width`).toBe(true);
        const overflow = await page.locator('.snippet pre').evaluateAll((list) => list.filter((el) => el.scrollWidth > el.clientWidth + 1).length);
        expect(overflow, `${id} question ${i + 1} snippet overflow`).toBe(0);
        snippets += await page.locator('.snippet').count();
      }
      expect(snippets).toBeGreaterThan(20);
    });
  }
}

test('every Vue topic practice set holds only Vue questions of that topic', async ({page}) => {
  await openVue(page);
  const hrefs = await page.locator('.topic-links a').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
  expect(hrefs).toHaveLength(8);
  for (const href of hrefs) {
    await page.goto(href);
    await expect(page.locator('.question-panel')).toBeVisible();
    const list = await attempts(page);
    const snapshot = list[list.length - 1].snapshot.questions;
    const topic = new URL(href, 'http://x/').searchParams.get('topic');
    expect(snapshot.length, topic).toBeGreaterThan(0);
    expect([...new Set(snapshot.flatMap((q) => q.topics))], topic).toEqual([topic]);
    expect(snapshot.every((q) => q.id.startsWith('vue-0')), topic).toBe(true);
  }
});

test('Vue and frontend answers stay separate and a reload resumes the Vue attempt', async ({page}) => {
  await page.goto('pages/quiz.html?exam=frontend-01&mode=study&minutes=0&new=1');
  await page.locator('.choice').first().click();
  await page.goto('pages/quiz.html?exam=vue-01&mode=study&minutes=0&new=1');
  await page.locator('.choice').nth(2).click();
  const before = await attempts(page);
  const vue = before.filter((a) => a.examId === 'vue-01');
  const frontend = before.filter((a) => a.examId === 'frontend-01');
  expect(vue).toHaveLength(1);
  expect(frontend).toHaveLength(1);
  const answered = (a) => Object.keys(a.answers || {}).length;
  expect(answered(vue[0])).toBe(1);
  expect(answered(frontend[0])).toBe(1);
  expect(Object.keys(vue[0].answers)[0].startsWith('vue-01')).toBe(true);

  await page.goto('pages/quiz.html?exam=vue-01&mode=study&minutes=0');
  await expect(page.locator('.choice.selected, .choice[aria-checked="true"], .choice input:checked').first()).toBeVisible();
  const after = await attempts(page);
  expect(after.filter((a) => a.examId === 'vue-01')).toHaveLength(1);
  expect(answered(after.find((a) => a.examId === 'vue-01'))).toBe(1);
});

test('the Vue track links its cheat sheet and the note has the eight keyword sections', async ({page}) => {
  await openVue(page);
  await expect(page.getByRole('link', {name: /^Vue 핵심 요약/})).toHaveAttribute('href', /note=vue-cheatsheet/);
  await page.goto('pages/concepts.html?note=vue-cheatsheet');
  await expect(page.locator('.note h2')).toHaveCount(8);
  await expect(page.locator('.note h2').first()).toContainText('Vue 기본 구조');
  await expect(page.locator('.note h2').last()).toContainText('computed vs watch');
  expect(await page.locator('body').innerText()).not.toContain('�');
});

test('the Vue cheat sheet fits a 360px screen and its section link reaches the heading', async ({page}) => {
  await page.setViewportSize({width: 360, height: 780});
  await page.goto('pages/concepts.html?note=vue-cheatsheet');
  await expect(page.locator('.note h2').first()).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  const section = '5. Vue Router';
  await page.goto('pages/concepts.html?note=vue-cheatsheet&section=' + encodeURIComponent(section));
  await expect(page.locator('.note h2', {hasText: section})).toBeInViewport();
});

test('the Vue cheat sheet tables fit a 360px screen without sideways scrolling', async ({page}) => {
  await page.setViewportSize({width: 360, height: 780});
  await page.goto('pages/concepts.html?note=vue-cheatsheet');
  await expect(page.locator('.note h2').first()).toBeVisible();
  const clipped = await page.locator('.note-table').evaluateAll((list) => list.filter((el) => el.scrollWidth > el.clientWidth + 1).length);
  expect(clipped).toBe(0);
});
