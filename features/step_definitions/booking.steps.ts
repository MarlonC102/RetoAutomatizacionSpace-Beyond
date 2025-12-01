import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, isTrue } from '@serenity-js/assertions';

import { CustomWorld } from '../support/world';

import { OpenTheApp } from '@src/tasks/OpenTheApp';
import { ApplyTripFilters } from '@src/tasks/ApplyTripFilters';
import { ChooseDestination } from '@src/tasks/ChooseDestination';
import { CompleteCheckout } from '@src/tasks/CompleteCheckout';
import { CheckoutIsFilled } from '@src/questions/CheckoutIsFilled';

import type { TripSearch } from '@src/model/TripSearch';
import type { PriceRange } from '@src/model/PriceRange';
import type { BookingData } from '@src/model/BookingData';

Given('the user opens the application', async function (this: CustomWorld) {
  await this.actor.attemptsTo(OpenTheApp.atBaseUrl());
});

When(
  'the user applies trip filters departing {string} returning {string} with {int} adults and {int} children and price between {int} and {int}',
  async function (
    this: CustomWorld,
    departing: string,
    returning: string,
    adults: number,
    children: number,
    minPrice: number,
    maxPrice: number,
  ) {
    const trip: TripSearch = { departing, returning, adults, children };
    const range: PriceRange = { min: minPrice, max: maxPrice };

    await this.actor.attemptsTo(ApplyTripFilters.using(trip, range));
  }
);

When('the user selects destination {string}', async function (this: CustomWorld, destination: string) {
  await this.actor.attemptsTo(ChooseDestination.named(destination));
});

When(
  'the user completes checkout with full name {string} email {string} ssn {string} phone {string} promo {string} and document {string}',
  async function (
    this: CustomWorld,
    fullName: string,
    email: string,
    ssn: string,
    phone: string,
    promoCode: string,
    document: string,
  ) {
    const booking: BookingData = {
      fullName,
      email,
      ssn,
      phone,
      promoCode,
      documentFixture: document,
    };

    this.booking = booking;

    await this.actor.attemptsTo(CompleteCheckout.using(booking));
  }
);

Then('the user should see {string}', async function (this: CustomWorld, _expected: string) {
 const booking = this.booking;
  if (!booking) throw new Error('Booking data was not captured in World');

  await this.actor.attemptsTo(
    Ensure.that(CheckoutIsFilled.with(booking), isTrue()),
  );
});
