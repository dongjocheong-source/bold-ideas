import { addSubscriber, findSubscriberByEmail } from "@/features/subscribe/api/subscriberStore";
import type { Subscriber } from "@/features/subscribe/domain/subscriber";
import { ApiError } from "@/lib/errors";

// Design Ref: §9.3 — server-side Application use case. Called only from the
// /api/subscribers Route Handler so the handler (Presentation) never touches
// Infrastructure (subscriberStore) directly. Owns the FR-05 duplicate-email rule.
export function createSubscription(email: string): Subscriber {
  if (findSubscriberByEmail(email)) {
    throw new ApiError(409, "CONFLICT", "Already subscribed");
  }
  return addSubscriber(email);
}
