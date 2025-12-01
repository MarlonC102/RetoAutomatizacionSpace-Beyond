import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { HomePage } from '@src/userinterface/pages/HomePage';
import { safeClick } from '@src/utils/playwright';

export const OpenDestinations = () =>
  Interaction.where(`#actor opens destination list`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());
    await safeClick(page.locator(HomePage.selectDestinationButton));
  });
