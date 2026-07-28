import { addInquiry } from "@/features/inquiry/api/inquiryStore";
import type { Inquiry, InquiryInput } from "@/features/inquiry/domain/inquiry";

// Design Ref: §9.3 — server-side Application use case, called only from the
// /api/inquiries Route Handler so it never touches Infrastructure directly.
export function createInquiry(input: InquiryInput): Inquiry {
  return addInquiry(input);
}
