export class Calendar {
  static readonly dialogActive = '.theme__dialog___1f3Zg.theme__active___3rz6t';
  static readonly wrapper = `${Calendar.dialogActive} .theme__calendarWrapper___15gNf`;

  static readonly title = `${Calendar.wrapper} .theme__title___2Ue3-`;
  static readonly prev  = `${Calendar.wrapper} button#left`;
  static readonly next  = `${Calendar.wrapper} button#right`;

  static day = (dayNumber: number) =>
    `${Calendar.wrapper} div[data-react-toolbox="day"]:not(.theme__disabled___2N4Gy) span:has-text("${dayNumber}")`;
}
