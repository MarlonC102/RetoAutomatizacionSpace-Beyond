export class ResultsPage {
  static destinationTitle = (name: string) => `//h5[normalize-space(.)='${name}']`;

  static bookButtonForDestination = (name: string) =>
    `//h5[normalize-space(.)='${name}']/ancestor::div[contains(@class,'GalleryItem__gallery-item')]//button[normalize-space(.)='Book']`;
}
