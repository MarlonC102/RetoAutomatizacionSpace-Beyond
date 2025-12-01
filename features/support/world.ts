import { IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Actor, actorCalled } from '@serenity-js/core';
import type { BookingData } from '@src/model/BookingData';

export class CustomWorld {
  actor: Actor;
  booking?: BookingData;

  constructor(_options: IWorldOptions) {
    this.actor = actorCalled('User');
  }
}

setWorldConstructor(CustomWorld);

