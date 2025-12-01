import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import type { BookingData } from '@src/model/BookingData';
import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';
import { safeClick, safeFill } from '@src/utils/playwright';

async function blur(page: any) {
  await page.keyboard.press('Tab').catch(() => {});
}

async function clickFirstPresent(...locators: any[]) {
  for (const loc of locators) {
    try {
      if ((await loc.count()) > 0) {
        await loc.scrollIntoViewIfNeeded?.().catch(() => {});
        await safeClick(loc);
        return true;
      }
    } catch {
      // sigue intentando
    }
  }
  return false;
}

async function waitUntilEnabled(locator: any, timeoutMs = 20000) {
  await locator.waitFor({ state: 'visible', timeout: timeoutMs });

  const page = locator.page();
  const start = Date.now();

  while (Date.now() - start < timeoutMs) {
    const enabled = await locator.isEnabled().catch(() => false);
    if (enabled) return;
    await page.waitForTimeout(100);
  }

  throw new Error('Pay now button did not become enabled within timeout');
}

export const FillCheckout = (booking: BookingData) =>
  Interaction.where(`#actor completes checkout (up to Pay now click)`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    await CheckoutPage.heading(page).waitFor({ state: 'visible', timeout: 20000 });
    await CheckoutPage.root(page).waitFor({ state: 'visible', timeout: 20000 });

    const inputs = CheckoutPage.editableInputs(page);
    const count = await inputs.count();

    if (count < 4) {
      throw new Error(`Checkout: expected >= 4 editable inputs, found ${count}`);
    }

    await safeFill(inputs.nth(0), booking.fullName); await blur(page);
    await safeFill(inputs.nth(1), booking.email);    await blur(page);
    await safeFill(inputs.nth(2), booking.ssn);      await blur(page);
    await safeFill(inputs.nth(3), booking.phone);    await blur(page);

    if (booking.promoCode && booking.promoCode.trim()) {
      if (count >= 5) {
        await safeFill(inputs.nth(4), booking.promoCode);
        await blur(page);
      }
      const applyBtn = CheckoutPage.applyButton(page);
      if (await applyBtn.count()) {
        await safeClick(applyBtn);
        await blur(page);
      }
    }

    if (booking.documentFixture && booking.documentFixture.trim()) {
      const file = CheckoutPage.fileInput(page);
      if (await file.count()) {
        await file.setInputFiles(`features/fixtures/${booking.documentFixture}`);
        await blur(page);
      }
    }

    await clickFirstPresent(
      CheckoutPage.termsCheckboxByRole(page),
      CheckoutPage.termsCheckboxToolbox(page),
      CheckoutPage.termsCheckboxLegacy(page),
    );
    await blur(page);

  });
