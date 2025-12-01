import { Task } from '@serenity-js/core';
import { SelectDestination } from '@src/interactions/SelectDestination';

export const ChooseDestination = {
  named: (destination: string) =>
    Task.where(`#actor chooses destination ${destination}`,
      SelectDestination(destination),
    ),
};
