import { Interaction } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';

import { HomePage } from '@src/userinterface/pages/HomePage';
import { Calendar } from '@src/userinterface/pages/Calendar';
import { parseDateSpec } from '@src/utils/date';
import { safeClick } from '@src/utils/playwright';

const months: Record<string, number> = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
};

async function goToMonth(page: any, target: Date) {
  for (let i = 0; i < 24; i++) {
    const raw = (await page.locator(Calendar.title).first().textContent())?.trim() ?? '';
    const [mName, yStr] = raw.split(/\s+/);

    const currentMonth = months[(mName ?? '').toLowerCase()];
    const currentYear = Number(yStr);

    if (
      Number.isFinite(currentYear) &&
      Number.isFinite(currentMonth) &&
      currentMonth === target.getMonth() &&
      currentYear === target.getFullYear()
    ) {
      return;
    }

    const current = (Number.isFinite(currentYear) && Number.isFinite(currentMonth))
      ? new Date(currentYear, currentMonth, 1)
      : new Date(target.getFullYear(), target.getMonth(), 1);

    const desired = new Date(target.getFullYear(), target.getMonth(), 1);

    if (current < desired) {
      await safeClick(page.locator(Calendar.next).first());
    } else {
      await safeClick(page.locator(Calendar.prev).first());
    }
  }

  throw new Error('Could not navigate to target month (max 24 steps)');
}

export const SetTripDates = (departingSpec: string, returningSpec: string) =>
  Interaction.where(`#actor sets trip dates`, async actor => {
    const page = await actor.answer(PlaywrightPage.current().nativePage());

    const departing = parseDateSpec(departingSpec);
    const returning = parseDateSpec(returningSpec);
    await safeClick(page.locator(HomePage.departingDateInput));
    await page.locator(Calendar.wrapper).first().waitFor({ state: 'visible', timeout: 15000 });
    await goToMonth(page, departing);
    await safeClick(page.locator(Calendar.day(departing.getDate())).first());
    await safeClick(page.locator(HomePage.calendarOkButton).first());
    await safeClick(page.locator(HomePage.returningDateInput));
    await page.locator(Calendar.wrapper).first().waitFor({ state: 'visible', timeout: 15000 });
    await goToMonth(page, returning);
    await safeClick(page.locator(Calendar.day(returning.getDate())).first());
    await safeClick(page.locator(HomePage.calendarOkButton).first());
    
  });
