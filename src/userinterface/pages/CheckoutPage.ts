import type { Locator, Page } from 'playwright';

export class CheckoutPage {
  static heading(page: Page): Locator {
    return page.locator('//h2[contains(normalize-space(.),"Checkout")]').first();
  }

  static dialog(page: Page): Locator {
    return page
      .locator('div[data-react-toolbox="dialog"], div[class*="theme__dialog"]')
      .filter({ has: this.heading(page) })
      .first();
  }

  static root(page: Page): Locator {
    return this.dialog(page).or(
      this.heading(page)
        .locator('xpath=ancestor::div[.//button[contains(normalize-space(.),"Pay now")]][1]')
        .first(),
    );
  }

  static editableInputs(page: Page): Locator {
    return this.root(page).locator('input.theme__inputElement___27dyY:not([readonly])');
  }

  static applyButton(page: Page): Locator {
    return this.root(page).locator('xpath=.//button[contains(normalize-space(.),"Apply")]').first();
  }

  static payNowButton(page: Page): Locator {
    return this.root(page).locator('xpath=.//button[contains(normalize-space(.),"Pay now")]').first();
  }

  static fileInput(page: Page): Locator {
    return this.root(page).locator('input[type="file"]').first();
  }

  static termsCheckboxInput(page: Page): Locator {
    return this.root(page).locator('label[data-react-toolbox="checkbox"] input[type="checkbox"]').first();
  }

  static termsCheckboxByRole(page: Page): Locator {
    return this.root(page).getByRole('checkbox').first();
  }

  static termsCheckboxToolbox(page: Page): Locator {
    return this.root(page).locator('div[data-react-toolbox="checkbox"]').first();
  }

  static termsCheckboxLegacy(page: Page): Locator {
    return this.root(page).locator('div.theme__check___2B20W').first();
  }

  private static inputContainerByLabel(page: Page, label: RegExp): Locator {
    return this.root(page).locator('div[data-react-toolbox="input"]').filter({ hasText: label }).first();
  }

  private static inputByLabelOrIndex(page: Page, label: RegExp, fallbackIndex: number): Locator {
    const byLabel = this.inputContainerByLabel(page, label).locator('input').first();
    return byLabel.or(this.editableInputs(page).nth(fallbackIndex));
  }

  static fullNameInput(page: Page): Locator {
    return this.inputByLabelOrIndex(page, /full\s*name/i, 0);
  }

  static emailInput(page: Page): Locator {
    return this.inputByLabelOrIndex(page, /email/i, 1);
  }

  static ssnInput(page: Page): Locator {
    return this.inputByLabelOrIndex(page, /(ssn|social)/i, 2);
  }

  static phoneInput(page: Page): Locator {
    return this.inputByLabelOrIndex(page, /phone/i, 3);
  }

  static promoInput(page: Page): Locator {
    return this.inputByLabelOrIndex(page, /(promo|code)/i, 4);
  }
}
