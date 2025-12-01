import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { CheckoutPage } from '@src/userinterface/pages/CheckoutPage';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

export const UploadDocument = (fixtureFileName: string) =>
  Interaction.where(`#actor uploads document ${fixtureFileName}`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    const filePath = resolve(process.cwd(), 'features/fixtures', fixtureFileName);
    if (!existsSync(filePath)) throw new Error(`Fixture file not found: ${filePath}`);

    const input = CheckoutPage.fileInput(page);
    const visible = await input.isVisible().catch(() => false);
    if (!visible) return;

    await input.setInputFiles(filePath);
  });
