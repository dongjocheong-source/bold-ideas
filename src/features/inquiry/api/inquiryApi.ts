import type { Inquiry, InquiryInput } from "@/features/inquiry/domain/inquiry";
import { ApiError } from "@/lib/errors";

// Design Ref: §4 API Specification — POST /api/inquiries.
export async function createInquiry(input: InquiryInput): Promise<Inquiry> {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const body = await response.json();

  if (!response.ok) {
    throw new ApiError(response.status, body.error.code, body.error.message, body.error.details);
  }

  return body as Inquiry;
}
