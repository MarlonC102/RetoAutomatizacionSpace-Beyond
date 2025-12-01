export class HomePage {
  static readonly departingDateInput = `//label[normalize-space(.)='Departing']/preceding-sibling::input[1]`;
  static readonly returningDateInput = `//label[normalize-space(.)='Returning']/preceding-sibling::input[1]`;


  static readonly calendarOkButton =
    '//div[contains(@class,"theme__dialog___") and contains(@class,"theme__active___")]//button[normalize-space(.)="Ok"]';

  static readonly adultsDropdown = "//input[@value='Adults (18+)']";
  static readonly childrenDropdown = "//input[@value='Children (0-7)']";
  static passengersOption = (value: number) => `//li[normalize-space(.)='${value}']`;

  static readonly selectDestinationButton = "//button[contains(text(),'Select Destination')]";
  static readonly loadMoreButton = "//button[contains(text(),'Load more')]";

  static readonly priceFilterBox = 'div.Gallery__price-filter___30IUc';

  static readonly priceMaxInput =
    `${HomePage.priceFilterBox} .PurpleSlider__input___3H1SF input[role="input"]`;
}
