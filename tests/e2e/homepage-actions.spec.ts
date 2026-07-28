import { test, expect } from "@playwright/test";

// Design Ref: §8.3 L2 UI Action Test Scenarios

test.describe("homepage UI actions", () => {
  test("home page loads Hero and latest posts", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "생각을 멈추지 않는 사람들을 위한 공간" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "최신 글" })).toBeVisible();
    await expect(page.locator("main a[href^='/posts/']")).toHaveCount(3);
  });

  test("posts list page loads all posts", async ({ page }) => {
    await page.goto("/posts");
    await expect(page.getByRole("heading", { name: "모든 글" })).toBeVisible();
    await expect(page.locator("main a[href^='/posts/']")).toHaveCount(3);
  });

  test("clicking a post card navigates to its detail page", async ({ page }) => {
    await page.goto("/posts");
    await page.locator("main a[href^='/posts/']").first().click();
    await expect(page).toHaveURL(/\/posts\/.+/);
    await expect(page.locator("article h1")).toBeVisible();
  });

  test("visiting an unknown slug shows the not-found screen", async ({ page }) => {
    await page.goto("/posts/does-not-exist");
    await expect(page.getByText("글을 찾을 수 없습니다")).toBeVisible();
  });

  test("subscribe form: success then duplicate error", async ({ page }) => {
    await page.goto("/");
    const email = `pw-ui-${Date.now()}@example.com`;
    const emailInput = page.getByPlaceholder("you@example.com");

    await emailInput.fill(email);
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("구독해주셔서 감사합니다!")).toBeVisible();

    await emailInput.fill(email);
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("이미 구독 중인 이메일입니다.")).toBeVisible();
  });

  test("subscribe form: invalid email shows validation error", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder("you@example.com").fill("not-an-email");
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("올바른 이메일 형식이 아닙니다")).toBeVisible();
  });

  test("inquiry form submits successfully", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await footer.getByLabel("이름").fill("Playwright");
    await footer.getByLabel("이메일").fill("pw-inquiry@example.com");
    await footer.getByLabel("메시지").fill("자동화 테스트 문의입니다.");
    await footer.getByRole("button", { name: "문의 보내기" }).click();
    await expect(page.getByText("문의가 접수되었습니다. 곧 답변드릴게요!")).toBeVisible();
  });
});
