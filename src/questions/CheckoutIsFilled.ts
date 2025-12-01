import { Question } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import type { BookingData } from '@src/model/BookingData';
import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';

const t = (s?: string) => (s ?? '').trim();
const digits = (s?: string) => (s ?? '').replace(/\D/g, '');

export const CheckoutIsFilled = {
  with: (expected: BookingData) =>
    Question.about('checkout is filled with expected data', async actor => {
      const page = await actor.answer(PlaywrightPage.current().nativePage());

      await CheckoutPage.heading(page).waitFor({ state: 'visible', timeout: 20000 });
      await CheckoutPage.root(page).waitFor({ state: 'visible', timeout: 20000 });

      const fullName = t(await CheckoutPage.fullNameInput(page).inputValue().catch(() => ''));
      const email    = t(await CheckoutPage.emailInput(page).inputValue().catch(() => ''));
      const ssn      = t(await CheckoutPage.ssnInput(page).inputValue().catch(() => ''));
      const phone    = t(await CheckoutPage.phoneInput(page).inputValue().catch(() => ''));

      if (fullName !== t(expected.fullName)) return false;
      if (email !== t(expected.email)) return false;
      if (digits(ssn) !== digits(expected.ssn)) return false;
      if (digits(phone) !== digits(expected.phone)) return false;

      const expectedPromo = t(expected.promoCode);
      if (expectedPromo) {
        const promo = CheckoutPage.promoInput(page);
        if (await promo.isVisible().catch(() => false)) {
          const promoVal = t(await promo.inputValue().catch(() => ''));
          if (promoVal !== expectedPromo) return false;
        }
      }

      const expectedDoc = t(expected.documentFixture);
      if (expectedDoc) {
        const file = CheckoutPage.fileInput(page);
        if (await file.isVisible().catch(() => false)) {
          const val = t((await file.getAttribute('value').catch(() => '')) ?? '');
          if (val && !val.toLowerCase().endsWith(expectedDoc.toLowerCase())) return false;
        }
      }

      const checkbox = CheckoutPage.root(page).locator('input[type="checkbox"]').first();
      if (await checkbox.isVisible().catch(() => false)) {
        const checked = await checkbox.isChecked().catch(() => false);
        if (!checked) return false;
      }

      return true;
    }),
};
