import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { HomePage } from '@src/userinterface/pages/HomePage';
import { safeFill } from '@src/utils/playwright';

export const SetPriceRange = (_min: number, max: number) =>
  Interaction.where(`#actor sets max price ${max}`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    const maxInput = page.locator(HomePage.priceMaxInput).first();

    const editable = await maxInput.isEditable().catch(() => false);
    if (!editable) throw new Error('Max price input is not editable');

    await safeFill(maxInput, String(max));
    await page.keyboard.press('Enter');
  });
