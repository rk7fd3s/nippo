export class NewPageLocators {
  static readonly CONTAINER = '//*[@data-testid="nippo-new"]';

  // 研修日入力フィールド
  static readonly NIPPOAT_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-nippo_at-input"]';

  // 研修時間開始入力フィールド
  static readonly NIPPO_START_TIME_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-start_time-input"]';

  // 研修時間終了入力フィールド
  static readonly NIPPO_END_TIME_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-end_time-input"]';

  // 研修時間補足入力フィールド
  static readonly NIPPO_TIME_OPTIONAL_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-time_optional-input"]';

  // 研修内容入力フィールド
  static readonly NIPPO_CONTENT_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-content-input"]';

  // 研修の感想入力フィールド
  static readonly NIPPO_THOUGHTS_INPUT =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-thoughts-input"]';

  // 送信ボタン
  static readonly NIPPO_SUBMIT_BUTTON =
    NewPageLocators.CONTAINER + '//*[@data-testid="nippo-submit-button"]';
}
