import { expect, test } from '@playwright/test';

const AGGREGATOR_HEALTHZ = 'http://localhost:8080/healthz';

test.describe('Lobby Dashboard TV Kiosk (LOBBY-03)', () => {
  test('/tv shows the TV dashboard and cards', async ({ page }) => {
    await page.goto('/tv');
    await expect(page.getByRole('heading', { name: /Desa Cibenda/i })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByLabel('Informasi Berjalan')).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('tv-dashboard.png') });
  });

  test('/tv shows fullscreen on 1920x1080 desktop', async ({ page }) => {
    // Fake page clock; the API's server_time follows it so the clock offset does not undo each beat.
    const t0 = Date.now();
    let elapsed = 0;
    await page.clock.install({ time: t0 });
    await page.route('**/api/lobby/{status,content}*', async (route) => {
      const response = await route.fetch();
      const json = (await response.json()) as Record<string, unknown>;
      await route.fulfill({
        response,
        json: { ...json, server_time: new Date(t0 + elapsed).toISOString() },
      });
    });
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/tv');
    await expect(page.getByRole('heading', { name: /Desa Cibenda/i })).toBeVisible({
      timeout: 15_000,
    });
    await page.waitForTimeout(600);
    await page.screenshot({
      path: test.info().outputPath('tv-fullscreen-1080p.png'),
    });

    // The panel advances one slide per 15-second beat (F10); capture one full cycle for inspection.
    const slideCount = await page.locator('section[aria-label="Topik"] > div > div').count();
    for (let i = 1; i <= slideCount; i++) {
      elapsed += 15_000;
      await page.clock.runFor(15_000);
      await page.screenshot({
        path: test.info().outputPath(`tv-slide-${i.toString().padStart(2, '0')}.png`),
      });
    }
  });

  test('/ shows the mobile page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Desa Cibenda/i })).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('mobile.png') });
    const outDir = process.env.SCREENSHOT_OUT_DIR;
    if (outDir) {
      await page.screenshot({ path: `${outDir}/mobile-normal.png`, fullPage: true });
    }
  });

  test('aggregator /healthz returns 200', async ({ request }) => {
    await expect
      .poll(async () => (await request.get(AGGREGATOR_HEALTHZ).catch(() => null))?.status(), {
        timeout: 30_000,
      })
      .toBe(200);
    expect(await (await request.get(AGGREGATOR_HEALTHZ)).json()).toEqual({ ok: true });
  });
});
