import { Interaction, notes } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';

export type CheckoutSnapshot = {
  fullName: string;
  email: string;
  ssn: string;
  phone: string;
  promoCode: string;
  documentValue: string;
};

const clean = (s: string) => (s ?? '').trim();

export const CaptureCheckoutData = () =>
  Interaction.where(`#actor captures checkout data`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    await CheckoutPage.heading(page).waitFor({ state: 'visible', timeout: 20000 });
    await CheckoutPage.root(page).waitFor({ state: 'visible', timeout: 20000 });

    const snap: CheckoutSnapshot = {
      fullName: clean(await CheckoutPage.fullNameInput(page).inputValue().catch(() => '')),
      email: clean(await CheckoutPage.emailInput(page).inputValue().catch(() => '')),
      ssn: clean(await CheckoutPage.ssnInput(page).inputValue().catch(() => '')),
      phone: clean(await CheckoutPage.phoneInput(page).inputValue().catch(() => '')),
      promoCode: clean(await CheckoutPage.promoInput(page).inputValue().catch(() => '')),
      documentValue: '',
    };

    const file = CheckoutPage.fileInput(page);
    if (await file.isVisible().catch(() => false)) {
      snap.documentValue = clean((await file.getAttribute('value').catch(() => '')) ?? '');
    }

    await notes<{ checkout: CheckoutSnapshot }>()
      .set('checkout', snap)
      .performAs(actor as any);
  });
