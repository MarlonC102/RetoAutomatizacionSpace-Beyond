import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';
import { safeClick } from '@src/utils/playwright';

export const AcceptTermsAndPay = () =>
  Interaction.where(`#actor accepts terms`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    await CheckoutPage.heading(page).waitFor({ state: 'visible', timeout: 20000 });

    const check = CheckoutPage.termsCheckboxLegacy(page);
    if (await check.isVisible().catch(() => false)) {
      await safeClick(check);
    }
  });
