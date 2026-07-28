import type { Subscriber } from "@/features/subscribe/domain/subscriber";
import { ApiError } from "@/lib/errors";

// Design Ref: §4 API Specification — POST /api/subscribers.
// Calls our own mock Route Handler today; swap the URL for bkend.ai's
// auto-generated REST endpoint later without changing the function signature.
export async function createSubscriber(email: string): Promise<Subscriber> {
  const response = await fetch("/api/subscribers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const body = await response.json();

  if (!response.ok) {
    throw new ApiError(response.status, body.error.code, body.error.message, body.error.details);
  }

  return body as Subscriber;
}
