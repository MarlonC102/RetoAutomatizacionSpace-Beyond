import { Task } from '@serenity-js/core';
import { Navigate } from '@serenity-js/web';

import { env } from '@src/config/env';

export const OpenTheApp = {
  atBaseUrl: () =>
    Task.where(`#actor opens the application`,
      Navigate.to(env.BASE_URL),
    ),
};
