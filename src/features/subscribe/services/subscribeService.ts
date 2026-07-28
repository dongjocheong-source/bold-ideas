import { createSubscriber } from "@/features/subscribe/api/subscribeApi";
import type { Subscriber } from "@/features/subscribe/domain/subscriber";

// Plan SC: 구독 폼 제출 시 이메일을 저장하고 중복 제출을 방지한다.
export async function subscribe(email: string): Promise<Subscriber> {
  return createSubscriber(email);
}
