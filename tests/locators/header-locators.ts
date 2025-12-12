export class HeaderLocators {
  // HEADER
  static readonly HEADER = '//header';

  // TITLE
  static readonly TITLE = HeaderLocators.HEADER + '//h1[contains(., "日報")]';

  // WRITE_BUTTON
  static readonly WRITE_BUTTON = HeaderLocators.HEADER + '//a[contains(., "書く")]';
}