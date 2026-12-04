import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const cases = [
  ['ai-front-office', 'AI Front Office для входящих заявок', true],
  ['rag-motorika', 'RAG-поддержка Motorika', true],
  ['ai-lead-triage', 'AI Lead Triage', true],
  ['linkedin-job-scout', 'Поиск вакансий и AI-подготовка отклика', true],
  ['ai-content-factory-lite', 'AI Content Factory Lite', false],
  ['ai-price-list-auditor', 'AI-аудитор прайс-листов', false],
] as const;

const sites = [
  [
    'mister-detailing',
    'Сайт-концепт «Мистер Детейлинг»',
    'https://mister-detailing.vercel.app/',
    'https://mister-detailing.vercel.app/admin',
  ],
  [
    'boujee-beauty-route',
    'Сайт-концепт Boujee',
    'https://deploy-stage-rho.vercel.app/',
    'https://deploy-stage-rho.vercel.app/admin/demo',
  ],
] as const;

test('homepage presents broad positioning, navigation and working contacts', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(new RegExp('VANIL / Иван Новичков'));
  await expect(
    page.getByRole('heading', {
      name: 'Создаю сайты и автоматизирую ручные процессы.',
    }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Обсудить задачу' })).toHaveAttribute(
    'href',
    'https://t.me/novichkov_ivan',
  );
  await expect(page.getByRole('link', { name: 'Написать на email' })).toHaveAttribute(
    'href',
    'mailto:ewan.novichkov@yandex.ru',
  );
  await expect(page.locator('body')).not.toContainText('только для автосервисов');

  const casesLink = page.getByRole('link', { name: 'Автоматизация', exact: true }).first();
  if (await casesLink.isVisible()) {
    await casesLink.click();
    await expect(page).toHaveURL(new RegExp('/cases/$'));
  }

  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations).toEqual([]);
});

test('site catalogue exposes all web projects', async ({ page }) => {
  await page.goto('/sites/');

  await expect(page.locator('article.site-card')).toHaveCount(5);
  await expect(page.getByText('Реализованный демо-проект', { exact: true })).toHaveCount(5);
  await expect(
    page.getByRole('heading', { name: 'Мясо Flow — магазин и Telegram Mini App' }),
  ).toBeVisible();
  for (const [, title] of sites) {
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  }
});

test('Myaso Flow links the public static demo and explains its local-only order flow', async ({
  page,
}) => {
  await page.goto('/sites/myaso-flow/');
  await expect(
    page.getByRole('heading', { name: 'Мясо Flow — магазин и Telegram Mini App' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Открыть сайт' })).toHaveAttribute(
    'href',
    'https://vanilvibecoder.github.io/myaso-flow/',
  );
  await expect(page.getByRole('link', { name: 'Исходники на GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/VanilVibecoder/myaso-flow',
  );
  await expect(
    page.getByText(/Публичная статическая версия оформляет пробный заказ локально в браузере/),
  ).toBeVisible();
  await expect(
    page.getByText(/Серверное сохранение заказа и панель обработки проверялись локально/),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Открыть редактор' })).toHaveCount(0);
});

for (const [slug, title, liveUrl, adminUrl] of sites) {
  test(`site ${slug} exposes both live surfaces and honest limitations`, async ({ page }) => {
    await page.goto(`/sites/${slug}/`);

    await expect(page.getByRole('heading', { name: title })).toBeVisible();
    await expect(page.getByText('Реализованный демо-проект', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Открыть сайт' })).toHaveAttribute('href', liveUrl);
    await expect(page.getByRole('link', { name: 'Открыть редактор' })).toHaveAttribute(
      'href',
      adminUrl,
    );
    await expect(page.getByText('Ограничения', { exact: true })).toBeVisible();
  });
}

test('case catalogue contains six honest case statuses', async ({ page }) => {
  await page.goto('/cases/');

  await expect(page.locator('article.case-card')).toHaveCount(6);
  await expect(page.getByText('Демонстрационный MVP').first()).toBeVisible();
  await expect(page.getByText('Учебный кейс').first()).toBeVisible();
  await expect(page.getByText('Публичный шаблон')).toBeVisible();
});

for (const [slug, title, hasWorkflowDownload] of cases) {
  test(`case ${slug} exposes architecture, tests, limitations and repository`, async ({ page }) => {
    await page.goto(`/cases/${slug}/`);

    await expect(page.getByRole('heading', { name: title })).toBeVisible();
    await expect(page.getByText('Проверено', { exact: true })).toBeVisible();
    await expect(page.getByText('Ограничения', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'GitHub' }).first()).toHaveAttribute(
      'href',
      new RegExp('github[.]com/VanilVibecoder/'),
    );
    const workflowLink = page.getByRole('link', { name: 'Открыть workflow' });
    if (hasWorkflowDownload) {
      await expect(workflowLink).toHaveAttribute(
        'href',
        new RegExp('^https://(github|raw[.]githubusercontent)[.]com/'),
      );
    } else {
      await expect(workflowLink).toHaveCount(0);
    }
  });
}

test('pages do not overflow horizontally', async ({ page }) => {
  for (const route of [
    '/',
    '/sites/',
    ...sites.map(([slug]) => `/sites/${slug}/`),
    '/cases/',
    ...cases.map(([slug]) => `/cases/${slug}/`),
  ]) {
    await page.goto(route);
    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth, `horizontal overflow at ${route}`).toBeLessThanOrEqual(
      dimensions.clientWidth + 1,
    );
  }
});

test('keyboard focus is visible and skip link works', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'К основному содержанию' });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await skipLink.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

test('unknown route renders the project 404 page', async ({ page }) => {
  const response = await page.goto('/route-that-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { name: 'Этот маршрут никуда не подключён.' }),
  ).toBeVisible();
});

test('zolotaya-ruka case links to the standalone landing with honest limitations', async ({
  page,
}) => {
  await page.goto('/sites/zolotaya-ruka/');
  await expect(page.getByRole('heading', { name: 'Лендинг «Золотая Рука»' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Открыть сайт' })).toHaveAttribute(
    'href',
    'https://vanilvibecoder.github.io/zolotaya-ruka/',
  );
  await expect(page.getByText('Ограничения', { exact: true })).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('green-paradise can be discovered from home and catalogue and opens the published demo', async ({
  page,
}) => {
  for (const route of ['/', '/sites/']) {
    await page.goto(route);
    const card = page.locator('article.site-card').filter({ hasText: 'Лендинг «Зелёный Рай»' });
    await expect(card).toBeVisible();
    await card.getByRole('heading', { name: 'Лендинг «Зелёный Рай»' }).getByRole('link').click();
    await expect(page).toHaveURL(/\/sites\/green-paradise\/$/);
    await expect(page.getByRole('link', { name: 'Открыть сайт' })).toHaveAttribute(
      'href',
      'https://vanilvibecoder.github.io/green-paradise/',
    );
  }
  await expect(page.getByText('Реализованный демо-проект', { exact: true })).toBeVisible();
  await expect(page.getByText(/Студия и сады вымышлены/)).toBeVisible();
  await expect(page.getByText(/форма не отправляет и не сохраняет данные/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Открыть редактор' })).toHaveCount(0);
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty('complete', true);
    expect(
      await image.evaluate((element: HTMLImageElement) => element.naturalWidth),
    ).toBeGreaterThan(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('standalone landing serves its own assets and Telegram under the nested path', async ({
  page,
}) => {
  await page.goto('/zolotaya-ruka/');
  await expect(page).toHaveTitle(/Золотая Рука/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://vanilvibecoder.github.io/zolotaya-ruka/',
  );
  await expect(page.locator('.sidebar-contact .button')).toHaveAttribute(
    'href',
    'https://t.me/novichkov_ivan',
  );
  await page.locator('.questions summary').first().click();
  await expect(page.locator('.questions details').first()).toHaveAttribute('open', '');
  await expect(page.locator('.gallery-body img')).toHaveJSProperty('complete', true);
  expect(
    await page
      .locator('.gallery-body img')
      .evaluate((img: HTMLImageElement) => img.naturalWidth > 0),
  ).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
