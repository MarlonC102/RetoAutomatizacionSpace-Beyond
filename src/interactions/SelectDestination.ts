import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { ResultsPage } from '@src/userinterface/pages/ResultsPage';
import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';
import { safeClick } from '@src/utils/playwright';

export const SelectDestination = (destination: string) =>
  Interaction.where(`#actor selects destination ${destination}`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    await page.locator(ResultsPage.destinationTitle(destination)).waitFor({ state: 'visible', timeout: 20000 });
    await safeClick(page.locator(ResultsPage.bookButtonForDestination(destination)));
    await CheckoutPage.heading(page).waitFor({ state: 'visible', timeout: 20000 });
    
  });
