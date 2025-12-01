import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { HomePage } from '@src/userinterface/pages/HomePage';
import { safeClick } from '@src/utils/playwright';

async function pickFromDropdown(page: any, inputSelector: string, value: number) {
  const dropdown = page
    .locator(inputSelector)
    .locator('xpath=ancestor::div[@data-react-toolbox="dropdown"][1]')
    .first();

  const input = dropdown.locator('input[role="input"]').first();
  const current = ((await input.inputValue().catch(() => '')) ?? '').trim();

  if (value === 0) {
    if (/children/i.test(current) || current === '') return;

    await safeClick(dropdown);

    const optionDefault = dropdown
      .locator('ul li')
      .filter({ hasText: /^\s*Children\s*\(0-7\)\s*$/ })
      .first();

    await optionDefault.waitFor({ state: 'visible', timeout: 15000 });
    await safeClick(optionDefault);
    return;
  }

  if (current === String(value)) return;

  await safeClick(dropdown);

  const option = dropdown
    .locator('ul li')
    .filter({ hasText: new RegExp(`^\\s*${value}\\s*$`) })
    .first();

  await option.waitFor({ state: 'visible', timeout: 15000 });
  await safeClick(option);
}

export const SetPassengers = (adults: number, children: number) =>
  Interaction.where(
    `#actor sets passengers adults=${adults} children=${children}`,
    async actor => {
      const page = await actor.answer(PlaywrightPage.current().nativePage());

      if (adults < 1) throw new Error(`Adults must be >= 1 (got ${adults})`);
      if (children < 0) throw new Error(`Children must be >= 0 (got ${children})`);

      await pickFromDropdown(page, HomePage.adultsDropdown, adults);
      await pickFromDropdown(page, HomePage.childrenDropdown, children);
    },
  );
