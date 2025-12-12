import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }
}

export const INVALID_BORDER_COLOR = "rgb(239, 68, 68)"; // 赤色のRGB値
