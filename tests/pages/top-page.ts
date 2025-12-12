import { BasePage } from "../base/base-page";
import { expect, Locator, Page } from "@playwright/test";
import { TopPageLocators } from "../locators/top-page-locators";

export class TopPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // 詳細画面に遷移するメソッド
    async gotoDetailPage(id: number): Promise<void> {
        const item: Locator = this.page.locator(TopPageLocators.NIPPO_DATA_ITEM(id));
        await item.click();
        await this.page.waitForLoadState("networkidle");
    }

    // 日報リストがあり、指定された件数であることを確認するメソッド
    async getNippoList(expectCount: number): Promise<void> {
        const list = this.page.locator(TopPageLocators.NIPPO_DATA_LIST);
        await list.isVisible();
        expect(list.locator("article")).toHaveCount(expectCount);
    }

    // 日報リストの特定の行のデータを取得するメソッド
    async getNippoDataAtRow(row: number): Promise<Locator> {
        const item: Locator = this.page.locator(TopPageLocators.NIPPO_DATA_ITEM(row));
        await item.isVisible();
        return item;
    }

    // 日報リストの特定の行のデータが指定されたデータと一致することを確認するメソッド
    async verifyNippoDataAtRow(item: Locator, article: any): Promise<void> {
        
        // itemの配下でdata-testidがnippo-nippo_dateの要素を取得し、nippo_atと一致することを確認
        const nippoAt = item.locator('[data-testid="nippo-nippo_date"]');
        await nippoAt.waitFor({ state: 'visible' });
        await expect(nippoAt).toHaveText(article.nippo_date_expected);

        // itemの配下でdata-testidがnippo-timeの要素を取得し、start_timeとend_timeとtime_optionalと一致することを確認
        const time = item.locator('[data-testid="nippo-nippo_time"]');
        await time.waitFor({ state: 'visible' });
        await expect(time).toHaveText(article.nippo_time_expected);

        // itemの配下でdata-testidがnippo-time_optionalの要素を取得し、time_optionalと一致することを確認
        if (article.time_optional) {
            const timeOptional = item.locator('[data-testid="nippo-time_optional"]');
            await timeOptional.waitFor({ state: 'visible' });
            await expect(timeOptional).toHaveText(article.time_optional);
        } else {
            // time_optionalが空の場合、要素が存在しないことを確認
            const timeOptional = item.locator('[data-testid="nippo-time_optional"]');
            await expect(timeOptional).toHaveCount(0);
        }

        // itemの配下でdata-testidがnippo-contentの要素を取得し、contentと一致することを確認
        const content = item.locator('[data-testid="nippo-content"]');
        await content.waitFor({ state: 'visible' });
        await expect(content).toHaveText(article.content);

        // itemの配下でdata-testidがnippo-thoughtsの要素を取得し、thoughtsと一致することを確認
        const thoughts = item.locator('[data-testid="nippo-thoughts"]');
        await thoughts.waitFor({ state: 'visible' });
        await expect(thoughts).toHaveText(article.thoughts_expected);

        // itemの配下でdata-testidがnippo-updatedの要素を取得し、created_atと一致することを確認
        const updated = item.locator('[data-testid="nippo-updated"]');
        await updated.waitFor({ state: 'visible' });
        await expect(updated).toHaveText(article.created_at_expected);
    }
}