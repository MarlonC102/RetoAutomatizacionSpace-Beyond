import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { HomePage } from '@src/userinterface/pages/HomePage';
import { safeClick } from '@src/utils/playwright';

export const LoadAllDestinations = (maxClicks = 30) =>
  Interaction.where(`#actor loads all destinations`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());
    const btn = page.locator(HomePage.loadMoreButton);

    for (let i = 0; i < maxClicks; i++) {
      const visible = await btn.isVisible().catch(() => false);
      if (!visible) break;

      const enabled = await btn.isEnabled().catch(() => false);
      if (!enabled) break;

      await safeClick(btn);
      await page.waitForTimeout(250);
    }
  });
