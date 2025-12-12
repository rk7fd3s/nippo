import { BasePage, INVALID_BORDER_COLOR } from "../base/base-page";
import { expect, Locator, Page } from "@playwright/test";
import { NewPageLocators } from "../locators/new-page-locators";

export class NewPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // 入力画面のコンテナが存在するか確認するメソッド
    async hasContents(): Promise<void> {
        const container: Locator = this.page.locator(NewPageLocators.CONTAINER);
        await container.isVisible();
    }

    // 各入力フィールドが存在するか確認するメソッド
    async hasInputFields(): Promise<void> {
        const nippoAtInput: Locator = this.page.locator(NewPageLocators.NIPPOAT_INPUT);
        await nippoAtInput.isVisible();

        const nippo_start_time: Locator = this.page.locator(NewPageLocators.NIPPO_START_TIME_INPUT);
        await nippo_start_time.isVisible();

        const nippo_end_time: Locator = this.page.locator(NewPageLocators.NIPPO_END_TIME_INPUT);
        await nippo_end_time.isVisible();

        const optionalInput: Locator = this.page.locator(NewPageLocators.NIPPO_TIME_OPTIONAL_INPUT);
        await optionalInput.isVisible();

        const contentInput: Locator = this.page.locator(NewPageLocators.NIPPO_CONTENT_INPUT);
        await contentInput.isVisible();

        const thoughtsInput: Locator = this.page.locator(NewPageLocators.NIPPO_THOUGHTS_INPUT);
        await thoughtsInput.isVisible();
    }

    // 研修日入力フィールドのバリデーションチェック
    async validateNippoAtInput(): Promise<void> {
        const nippoAtInput: Locator = this.page.locator(NewPageLocators.NIPPOAT_INPUT);
        
        // 初期状態では未入力なので、フォーカスを当てて離すとバリデーションが発動
        await nippoAtInput.focus();
        await nippoAtInput.blur();

        // 初期状態では未入力なのでバリデーションエラーになるはず
        const isValidInitial = await nippoAtInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).toBe(INVALID_BORDER_COLOR);

        // 正常な日付を入力してバリデーションが通ることを確認
        await nippoAtInput.fill("2024-12-15");
        const isValidAfterInput = await nippoAtInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInput).not.toBe(INVALID_BORDER_COLOR);

        // クリアして再度未入力状態にする
        await nippoAtInput.clear();
        await nippoAtInput.blur();
        const isValidAfterInvalidInput = await nippoAtInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInvalidInput).toBe(INVALID_BORDER_COLOR);
    }

    // 研修時間開始入力フィールドのバリデーションチェック
    async validateNippoStartTimeInput(): Promise<void> {
        const nippoStartTimeInput: Locator = this.page.locator(NewPageLocators.NIPPO_START_TIME_INPUT);
        // 初期状態では未入力なので、フォーカスを当てて離すとバリデーションが発動
        await nippoStartTimeInput.focus();
        await nippoStartTimeInput.blur();

        // 初期状態では未入力なのでバリデーションエラーになるはず
        const isValidInitial = await nippoStartTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).toBe(INVALID_BORDER_COLOR);

        // 正常な時間を入力してバリデーションが通ることを確認
        await nippoStartTimeInput.fill("10:00");
        const isValidAfterInput = await nippoStartTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInput).not.toBe(INVALID_BORDER_COLOR);

        // クリアして再度未入力状態にする
        await nippoStartTimeInput.clear();
        await nippoStartTimeInput.blur();
        const isValidAfterInvalidInput = await nippoStartTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInvalidInput).toBe(INVALID_BORDER_COLOR);
    }

    // 研修時間終了入力フィールドのバリデーションチェック
    async validateNippoEndTimeInput(): Promise<void> {
        const nippoEndTimeInput: Locator = this.page.locator(NewPageLocators.NIPPO_END_TIME_INPUT);
        await nippoEndTimeInput.focus();
        await nippoEndTimeInput.blur();

        // 初期状態では未入力なのでバリデーションエラーになるはず
        const isValidInitial = await nippoEndTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).toBe(INVALID_BORDER_COLOR);

        // 正常な時間を入力してバリデーションが通ることを確認
        await nippoEndTimeInput.fill("19:00");
        const isValidAfterInput = await nippoEndTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInput).not.toBe(INVALID_BORDER_COLOR);

        // クリアして再度未入力状態にする
        await nippoEndTimeInput.clear();
        await nippoEndTimeInput.blur();
        const isValidAfterInvalidInput = await nippoEndTimeInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInvalidInput).toBe(INVALID_BORDER_COLOR);
    }

    // 研修時間補足入力フィールドのバリデーションチェック（任意項目なのでバリデーションなし）
    async validateNippoTimeOptionalInput(): Promise<void> {
        const optionalInput: Locator = this.page.locator(NewPageLocators.NIPPO_TIME_OPTIONAL_INPUT);
        await optionalInput.focus();
        await optionalInput.blur();

        // 任意項目なので初期状態でもバリデーションエラーにはならないことを確認
        const isValidInitial = await optionalInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).not.toBe(INVALID_BORDER_COLOR);
    }

    // 研修内容入力フィールドのバリデーションチェック
    async validateNippoContentInput(): Promise<void> {
        const contentInput: Locator = this.page.locator(NewPageLocators.NIPPO_CONTENT_INPUT);
        await contentInput.focus();
        await contentInput.blur();

        // 初期状態では未入力なのでバリデーションエラーになるはず
        const isValidInitial = await contentInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).toBe(INVALID_BORDER_COLOR);

        // 正常な内容を入力してバリデーションが通ることを確認
        await contentInput.fill("テスト内容");
        const isValidAfterInput = await contentInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInput).not.toBe(INVALID_BORDER_COLOR);

        // クリアして再度未入力状態にする
        await contentInput.clear();
        await contentInput.blur();
        const isValidAfterInvalidInput = await contentInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInvalidInput).toBe(INVALID_BORDER_COLOR);
    }

    // 研修の感想入力フィールドのバリデーションチェック
    async validateNippoThoughtsInput(): Promise<void> {
        const thoughtsInput: Locator = this.page.locator(NewPageLocators.NIPPO_THOUGHTS_INPUT);
        await thoughtsInput.focus();
        await thoughtsInput.blur();

        // 初期状態では未入力なのでバリデーションエラーになるはず
        const isValidInitial = await thoughtsInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidInitial).toBe(INVALID_BORDER_COLOR);

        // 正常な内容を入力してバリデーションが通ることを確認
        await thoughtsInput.fill("テスト感想");
        const isValidAfterInput = await thoughtsInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInput).not.toBe(INVALID_BORDER_COLOR);

        // クリアして再度未入力状態にする
        await thoughtsInput.clear();
        await thoughtsInput.blur();
        const isValidAfterInvalidInput = await thoughtsInput.evaluate((el) => {return window.getComputedStyle(el).borderColor;});
        expect(isValidAfterInvalidInput).toBe(INVALID_BORDER_COLOR);
    }

    // バリデーションエラーがある状態で送信ボタンを押下したときの挙動を確認するメソッド
    async validateSubmitWithErrors(): Promise<void> {
        const submitButton: Locator = this.page.locator(NewPageLocators.NIPPO_SUBMIT_BUTTON);
        await submitButton.click();

        // 「このフィールドを入力してください。」というバリデーションメッセージが表示されることを確認
        const validationMessages: Locator = this.page.locator('text=このフィールドを入力してください。');
        await expect(validationMessages).toHaveCount(3); // 必須項目3つ分のメッセージが表示されるはず
    }

    // 各入力フィールドにデータを入力するメソッド
    async fillInputFields(data: {
        nippo_at: string;
        start_time: string;
        end_time: string;
        time_optional?: string;
        content: string;
        thoughts: string;
    }): Promise<void> {
        await this.page.locator(NewPageLocators.NIPPOAT_INPUT).fill(data.nippo_at);
        await this.page.locator(NewPageLocators.NIPPO_START_TIME_INPUT).fill(data.start_time);
        await this.page.locator(NewPageLocators.NIPPO_END_TIME_INPUT).fill(data.end_time);
        
        if (data.time_optional) {
            await this.page.locator(NewPageLocators.NIPPO_TIME_OPTIONAL_INPUT).fill(data.time_optional);
        }
        
        await this.page.locator(NewPageLocators.NIPPO_CONTENT_INPUT).fill(data.content);
        await this.page.locator(NewPageLocators.NIPPO_THOUGHTS_INPUT).fill(data.thoughts);
    }

    // フォームを送信するメソッド
    async submitForm(): Promise<void> {
        const submitButton: Locator = this.page.locator(NewPageLocators.NIPPO_SUBMIT_BUTTON);
        await submitButton.click();
    }

    // API呼び出しが行われたことを確認するメソッド
    async verifyApiCallOnSubmit(data: {
        nippo_at: string;
        start_time: string;
        end_time: string;
        time_optional?: string;
        content: string;
        thoughts: string;
    }): Promise<void> {
        // APIリクエストを待機
        const response = await this.page.waitForResponse(
            response => response.url().includes('/apis/nippo') && response.request().method() === 'POST'
        );

        const postData = await response.request().postDataJSON();
        // 送信されたデータが期待通りであることを確認
        expect(postData.nippo_at).toBe(data.nippo_at);
        expect(postData.start_time).toBe(data.start_time);
        expect(postData.end_time).toBe(data.end_time);
        expect(postData.time_optional).toBe(data.time_optional || "");
        expect(postData.content).toBe(data.content);
        expect(postData.thoughts).toBe(data.thoughts);
        
        // ステータスコードが201であることを確認
        expect(response.status()).toBe(201);
    }
}