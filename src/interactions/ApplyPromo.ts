import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';
import { safeClick } from '@src/utils/playwright';

export const ApplyPromo = () =>
  Interaction.where(`#actor applies promo`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    const btn = CheckoutPage.applyButton(page);

    const visible = await btn.isVisible().catch(() => false);
    if (!visible) return;

    const enabled = await btn.isEnabled().catch(() => false);
    if (!enabled) return;               

    await safeClick(btn);
  });
