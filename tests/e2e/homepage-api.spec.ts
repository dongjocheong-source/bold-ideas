import { test, expect } from "@playwright/test";

// Design Ref: §8.2 L1 API Test Scenarios

test.describe("homepage API", () => {
  test("GET /api/posts returns a list", async ({ request }) => {
    const res = await request.get("/api/posts");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.pagination.total).toBeGreaterThan(0);
    expect(body.data[0]).not.toHaveProperty("content");
  });

  test("GET /api/posts/:slug returns detail for a valid slug", async ({ request }) => {
    const res = await request.get("/api/posts/modern-homepage-mistakes");
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.content).toBeTruthy();
  });

  test("GET /api/posts/:slug returns 404 for an unknown slug", async ({ request }) => {
    const res = await request.get("/api/posts/does-not-exist");
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body.error.code).toBe("NOT_FOUND");
  });

  test("POST /api/subscribers creates then rejects a duplicate", async ({ request }) => {
    const email = `playwright-${Date.now()}@example.com`;

    const created = await request.post("/api/subscribers", { data: { email } });
    expect(created.status()).toBe(201);

    const duplicate = await request.post("/api/subscribers", { data: { email } });
    expect(duplicate.status()).toBe(409);
    const body = await duplicate.json();
    expect(body.error.code).toBe("CONFLICT");
  });

  test("POST /api/subscribers rejects invalid email", async ({ request }) => {
    const res = await request.post("/api/subscribers", { data: { email: "not-an-email" } });
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body.error.details.fieldErrors.email).toBeTruthy();
  });

  test("POST /api/inquiries creates an inquiry", async ({ request }) => {
    const res = await request.post("/api/inquiries", {
      data: { name: "Playwright", email: "pw@example.com", message: "hello" },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.id).toBeTruthy();
  });
});
