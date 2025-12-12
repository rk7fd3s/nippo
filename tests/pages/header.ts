import { BasePage } from "../base/base-page";
import { expect, Locator, Page } from "@playwright/test";
import { HeaderLocators } from "../locators/header-locators";

export class Header extends BasePage {
    constructor(page: Page) {
        super(page);
    }
    
    // 新規作成画面に遷移するメソッド
    async gotoNewPage(): Promise<void> {
        const writeButton: Locator = this.page.locator(HeaderLocators.WRITE_BUTTON);
        await writeButton.click();
        await this.page.waitForLoadState("networkidle");
    }

    // ヘッダに関する表示内容を確認するメソッド
    async hasContents(): Promise<void> {
        // ヘッダタイトルが「日報」であることを確認
        const heading: Locator = this.page.locator(HeaderLocators.TITLE);
        await heading.isVisible();
        expect(heading).toHaveText("日報");

        // "書く"というアンカーボタンが存在し、活性化されていることを確認
        const writeButton: Locator = this.page.locator(HeaderLocators.WRITE_BUTTON);
        await writeButton.isVisible();
        expect(writeButton).toBeEnabled();
    }
}