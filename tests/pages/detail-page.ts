import { BasePage } from "../base/base-page";
import { DetailPageLocators } from "../locators/detail-page-locators";
import { expect, Locator, Page } from "@playwright/test";

export class DetailPage extends BasePage {
    protected id: number;
    constructor(page: Page, id: number) {
        super(page);
        this.id = id;
    }

    // 詳細画面の日報データの存在を確認し、Locatorを返すメソッド
    async getNippoData(): Promise<Locator> {
        const item: Locator = this.page.locator(DetailPageLocators.NIPPO_DATA(this.id));
        await item.isVisible();
        return item;
    }

    // 日報の詳細データの内容が指定されたデータと一致することを確認するメソッド
    async verifyNippoData(item: Locator, article: any): Promise<void> {
        // itemの配下でdata-testidがnippo-nippo_dateの要素を取得し、nippo_atと一致することを確認
        const nippoAt = item.locator('[data-testid="nippo-nippo_date"]');
        await expect(nippoAt).toHaveText(article.nippo_date_expected);

        // itemの配下でdata-testidがnippo-timeの要素を取得し、start_timeとend_timeとtime_optionalと一致することを確認
        const time = item.locator('[data-testid="nippo-nippo_time"]');
        await expect(time).toHaveText(article.nippo_time_expected);

        // itemの配下でdata-testidがnippo-time_optionalの要素を取得し、time_optionalと一致することを確認
        if (article.time_optional) {
            const timeOptional = item.locator('[data-testid="nippo-time_optional"]');
            await expect(timeOptional).toHaveText(article.time_optional);
        }

        // itemの配下でdata-testidがnippo-contentの要素を取得し、contentと一致することを確認
        const content = item.locator('[data-testid="nippo-content"]');
        await expect(content).toHaveText(article.content);

        // itemの配下でdata-testidがnippo-thoughtsの要素を取得し、thoughtsと一致することを確認
        const thoughts = item.locator('[data-testid="nippo-thoughts"]');
        await expect(thoughts).toHaveText(article.thoughts_expected);

        // itemの配下でdata-testidがnippo-updatedの要素を取得し、created_atと一致することを確認
        const updated = item.locator('[data-testid="nippo-updated"]');
        await expect(updated).toHaveText(article.created_at_expected);
    }
}