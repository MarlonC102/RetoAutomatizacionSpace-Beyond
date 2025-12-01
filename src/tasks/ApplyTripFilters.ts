import { Task } from '@serenity-js/core';

import type { TripSearch } from '@src/model/TripSearch';
import type { PriceRange } from '@src/model/PriceRange';

import { ensureValidPriceRange } from '@src/rules/price.rules';

import { SetTripDates } from '@src/interactions/SetTripDates';
import { SetPassengers } from '@src/interactions/SetPassengers';
import { OpenDestinations } from '@src/interactions/OpenDestinations';
import { LoadAllDestinations } from '@src/interactions/LoadAllDestinations';
import { SetPriceRange } from '@src/interactions/SetPriceRange';

export const ApplyTripFilters = {
  using: (trip: TripSearch, range: PriceRange) => {
    ensureValidPriceRange(range.min, range.max);

    return Task.where(`#actor applies trip filters`,
      SetTripDates(trip.departing, trip.returning),
      SetPassengers(trip.adults, trip.children),
      LoadAllDestinations(),
      OpenDestinations(),
      SetPriceRange(range.min, range.max),
    );
  },
};
