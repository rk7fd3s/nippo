import { DetailPage } from "../pages/detail-page";
import { Header } from "../pages/header";
import { test } from "@playwright/test";
import { TopPage } from "../pages/top-page";
import { NewPage } from "../pages/new-page";

test.describe("Home Page with Mocked API", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/");

    await page.waitForLoadState("networkidle");
  });

  test("should display the page header", async ({ page }) => {
    const header = new Header(page);
    await header.hasContents();
  });

  test("should display article content from mocked API", async ({ page }) => {
    const topPage = new TopPage(page);

    // 日報情報が10件表示されていることを確認
    topPage.getNippoList(10);

    // 1行目の日報データがモックデータと一致していることを確認
    const nippoDataRow1 = await topPage.getNippoDataAtRow(1);

    await topPage.verifyNippoDataAtRow(nippoDataRow1, {
      nippo_date_expected: "2024年12月10日",
      nippo_time_expected: "10:00～19:00",
      content: "TypeScript基礎とNext.jsの学習進行",
      thoughts_expected:
        "今日はTypeScriptの型定義について深く学びました。ジ...",
      created_at_expected: "Updated 2024-12-10 19:15:00",
    });

    // 10行目の日報データがモックデータと一致していることを確認
    const nippoDataRow10 = await topPage.getNippoDataAtRow(10);
    

    await topPage.verifyNippoDataAtRow(nippoDataRow10, {
      nippo_date_expected: "2024年11月27日",
      nippo_time_expected: "10:00～19:00",
      content: "Webアプリケーション開発概論",
      thoughts_expected:
        "フロントエンドとバックエンドの役割分担について学習しました。...",
      time_optional: "(移動時間のため休憩)",
      created_at_expected: "Updated 2024-11-27 19:20:00",
    });
  });

  // 日報の一つを選んで、押下。詳細画面に繊維し、期待する文字列が表示されることを確認するテスト
  test("should navigate to detail page when an article is clicked", async ({
    page,
  }) => {
    const topPage = new TopPage(page);

    // 2行目の日報データをクリック
    await topPage.gotoDetailPage(2);

    // 詳細画面に遷移したことを確認
    await page.waitForURL("**/detail/9");

    const detailPage = new DetailPage(page, 9);

    const item = await detailPage.getNippoData();
    detailPage.verifyNippoData(item, {
      nippo_date_expected: "2024年12月09日",
      nippo_time_expected: "10:00～19:00",
      content: "Reactコンポーネント設計とステート管理",
      thoughts_expected:
        "React Hooksを使用したコンポーネント設計について学習しました。useStateとuseEffectの使い分けが重要であることを理解し、複数のステート管理パターンを試験的に実装してみました。パフォーマンス最適化のためのuseMemoとuseCallbackの効果も確認できました。コンポーネントの責任を明確にすることで、テストも書きやすくなることを実感しました。",
      created_at_expected: "Updated 2024-12-09 19:20:00",
    });
  });

  // 新規作成画面に遷移し、各入力欄が存在することと、バリデーションチェックを行うテスト
  test("should navigate to new page and verify input fields and validation", async ({
    page,
  }) => {
    const header = new Header(page);

    // "書く"ボタンをクリックして新規作成画面に遷移
    await header.gotoNewPage();

    // 新規作成画面に遷移したことを確認
    await page.waitForURL("**/new");

    const newPage = new NewPage(page);

    // 各入力欄が存在することを確認
    await newPage.hasInputFields();

    // 各項目のバリデーションチェック
    await newPage.validateNippoAtInput();
    await newPage.validateNippoStartTimeInput();
    await newPage.validateNippoEndTimeInput();
    await newPage.validateNippoTimeOptionalInput();
    await newPage.validateNippoContentInput();
    await newPage.validateNippoThoughtsInput();
  });

  // 新規作成画面にて、バリデーションエラーが無い状態で送信ボタンを押下したときの挙動を確認するテスト
  test("should submit the form successfully when there are no validation errors", async ({
    page,
  }) => {
    const header = new Header(page);
    // "書く"ボタンをクリックして新規作成画面に遷移
    await header.gotoNewPage();

    // 新規作成画面に遷移したことを確認
    await page.waitForURL("**/new");
    const newPage = new NewPage(page);

    // 入力するデータを定義
    const inputData = {
      nippo_at: "2024-12-20",
      start_time: "10:00",
      end_time: "19:00",
      time_optional: "移動時間のため休憩",
      content: "新規日報のテスト内容",
      thoughts: "新規日報のテスト感想",
    };

    // 各入力欄に正常なデータを入力
    await newPage.fillInputFields(inputData);

    // 送信ボタンを押下
    await newPage.submitForm();

    // 登録APIが期待するデータで呼ばれていることを確認
    await newPage.verifyApiCallOnSubmit(inputData);

    // 送信後、トップページに遷移することを確認
    await page.waitForURL("http://localhost:3000/");
  });
});
