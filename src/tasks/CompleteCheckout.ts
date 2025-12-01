import { Task } from '@serenity-js/core';

import type { BookingData } from '@src/model/BookingData';
import { ensureValidPuertoRicoPhone } from '@src/rules/phone.rules';

import { FillCheckout } from '@src/interactions/FillCheckout';
import { UploadDocument } from '@src/interactions/UploadDocument';
import { ApplyPromo } from '@src/interactions/ApplyPromo';
import { AcceptTermsAndPay } from '@src/interactions/AcceptTermsAndPay';

export const CompleteCheckout = {
  using: (data: BookingData) => {
    ensureValidPuertoRicoPhone(data.phone);

    return Task.where(`#actor completes checkout`,
      FillCheckout(data),
      ApplyPromo(),
      UploadDocument(data.documentFixture),
      AcceptTermsAndPay(),
    );
  },
};
