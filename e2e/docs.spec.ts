import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.goto('/');
});

async function goHash(page: Page, hash: string) {
  await page.evaluate((h) => { window.location.hash = h; }, hash);
}

test('mostra a visão geral da Nebula UI', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Nebula UI' })).toBeVisible();
  await expect(page.getByText('20+ componentes')).toBeVisible();
});

test('navega até a página de componentes', async ({ page }) => {
  await goHash(page, '#/componentes/buttons');
  await expect(page.getByRole('heading', { name: 'Button', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Destructive' })).toBeVisible();
});

test('troca o acento e reflete no <html>', async ({ page }) => {
  await goHash(page, '#/acentos');
  await page.getByRole('button', { name: 'Violet', exact: true }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute('data-accent'))).toBe('violet');
  // navy remove o atributo
  await page.getByRole('button', { name: 'Navy', exact: true }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.hasAttribute('data-accent'))).toBe(false);
});

test('alterna o tema claro/escuro', async ({ page }) => {
  const isDark = () => page.evaluate(() => document.documentElement.classList.contains('dark'));
  const before = await isDark();
  await page.getByRole('button', { name: 'Alternar tema' }).click();
  await expect.poll(isDark).toBe(!before);
});

test('mostra o código no Showcase', async ({ page }) => {
  await goHash(page, '#/componentes/buttons');
  await page.getByRole('button', { name: 'Código' }).first().click();
  await expect(page.getByText('<Button>Default</Button>').first()).toBeVisible();
});
