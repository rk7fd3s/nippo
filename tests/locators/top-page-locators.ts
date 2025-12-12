export class TopPageLocators {
  // NIPPO_DATA_LIST
  static readonly NIPPO_DATA_LIST = '//div[@id="nippos"]';

  // NIPPO_DATA_ITEM IDを与えるとそのデータを取得する
  static readonly NIPPO_DATA_ITEM_BY_ID = (id: number) => `//div[@data-testid="nippo-${id}"]`;
  
  // NIPPO_DATA_ITEM 行番号を与えるとその行のデータを取得する（1始まり）
  static readonly NIPPO_DATA_ITEM = (row: number) => `${TopPageLocators.NIPPO_DATA_LIST}/div[${row}]`;
}