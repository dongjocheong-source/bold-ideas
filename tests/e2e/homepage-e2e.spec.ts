import { test, expect } from "@playwright/test";

// Design Ref: §8.4 L3 E2E Scenario Test Scenarios

test.describe("homepage E2E journeys", () => {
  test("guest browsing: home -> latest post card -> detail with title and content", async ({
    page,
  }) => {
    await page.goto("/");
    const firstCard = page.locator("main a[href^='/posts/']").first();
    const title = await firstCard.locator("h3").innerText();

    await firstCard.click();
    await expect(page.locator("article h1")).toHaveText(title);
    await expect(page.locator("article")).not.toBeEmpty();
  });

  test("posts list -> detail: title matches between list and detail", async ({ page }) => {
    await page.goto("/posts");
    const firstCard = page.locator("main a[href^='/posts/']").first();
    const title = await firstCard.locator("h3").innerText();

    await firstCard.click();
    await expect(page.locator("article h1")).toHaveText(title);
  });

  test("subscribe completion flow with resubmission handling", async ({ page }) => {
    await page.goto("/");
    const email = `pw-e2e-${Date.now()}@example.com`;
    const emailInput = page.getByPlaceholder("you@example.com");

    await emailInput.fill(email);
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("구독해주셔서 감사합니다!")).toBeVisible();

    await emailInput.fill(email);
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("이미 구독 중인 이메일입니다.")).toBeVisible();
  });

  test("inquiry completion flow from any page via footer", async ({ page }) => {
    await page.goto("/posts");
    const footer = page.locator("footer");
    await footer.getByLabel("이름").fill("Journey Tester");
    await footer.getByLabel("이메일").fill("journey@example.com");
    await footer.getByLabel("메시지").fill("전체 여정 테스트입니다.");
    await footer.getByRole("button", { name: "문의 보내기" }).click();
    await expect(page.getByText("문의가 접수되었습니다. 곧 답변드릴게요!")).toBeVisible();
  });

  test("error handling: invalid slug and invalid subscribe email both give clear feedback", async ({
    page,
  }) => {
    await page.goto("/posts/unknown-slug-xyz");
    await expect(page.getByText("글을 찾을 수 없습니다")).toBeVisible();

    await page.goto("/");
    await page.getByPlaceholder("you@example.com").fill("bad-email");
    await page.getByRole("button", { name: "구독하기" }).click();
    await expect(page.getByText("올바른 이메일 형식이 아닙니다")).toBeVisible();
  });
});
