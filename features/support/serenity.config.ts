import 'dotenv/config';

import { BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';

import { Cast, configure } from '@serenity-js/core';
import { ConsoleReporter } from '@serenity-js/console-reporter';
import { Photographer, TakePhotosOfFailures } from '@serenity-js/web';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';

import playwright from 'playwright';
import type { Browser } from 'playwright';

import { env } from '@src/config/env';

setDefaultTimeout(env.TIMEOUT_MS);

let browser: Browser;

BeforeAll(async () => {
  const launcher = (playwright as any)[env.BROWSER] ?? playwright.chromium;

  browser = await launcher.launch({
    headless: env.HEADLESS,
    slowMo: env.SLOW_MO_MS,
    args: env.BROWSER === 'chromium' ? ['--start-maximized'] : [],
  });

  configure({
    crew: [
      ConsoleReporter.forDarkTerminals(),
      '@serenity-js/serenity-bdd',
      ['@serenity-js/core:ArtifactArchiver', { outputDirectory: 'target/site/serenity' }],
      Photographer.whoWill(TakePhotosOfFailures),
    ],

    actors: Cast.where(actor =>
      actor.whoCan(
        BrowseTheWebWithPlaywright.using(
          browser,
          { viewport: null },
          { defaultTimeout: env.TIMEOUT_MS, defaultNavigationTimeout: env.TIMEOUT_MS },
        ),
      ),
    ),
  });
});

AfterAll(async () => {
  await browser?.close();
});
