import type { Inquiry, InquiryInput } from "@/features/inquiry/domain/inquiry";

// Design Ref: §3 Data Model (inquiries) — in-memory mock store.
// Swap for a bkend.ai collection later; only this module needs to change.
const inquiries: Inquiry[] = [];

export function addInquiry(input: InquiryInput): Inquiry {
  const inquiry: Inquiry = {
    id: String(inquiries.length + 1),
    ...input,
    createdAt: new Date().toISOString(),
  };
  inquiries.push(inquiry);
  return inquiry;
}
