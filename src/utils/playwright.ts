import type { Locator } from 'playwright';

export async function safeClick(locator: Locator, opts: { timeout?: number; force?: boolean } = {}) {
  const timeout = opts.timeout ?? 15000;
  await locator.waitFor({ state: 'visible', timeout });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await locator.click({ timeout, force: opts.force ?? false });
}

export async function safeFill(locator: Locator, value: string, opts: { timeout?: number } = {}) {
  const timeout = opts.timeout ?? 15000;
  await locator.waitFor({ state: 'visible', timeout });
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  await locator.click({ timeout });
  await locator.fill(value, { timeout });
}
