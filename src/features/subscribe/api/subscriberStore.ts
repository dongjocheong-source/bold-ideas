import type { Subscriber } from "@/features/subscribe/domain/subscriber";

// Design Ref: §3 Data Model (subscribers) — in-memory mock store.
// Swap for a bkend.ai collection later; only this module needs to change.
const subscribers: Subscriber[] = [];

export function findSubscriberByEmail(email: string): Subscriber | undefined {
  return subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
}

export function addSubscriber(email: string): Subscriber {
  const subscriber: Subscriber = {
    id: String(subscribers.length + 1),
    email,
    createdAt: new Date().toISOString(),
  };
  subscribers.push(subscriber);
  return subscriber;
}
