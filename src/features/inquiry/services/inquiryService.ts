import { createInquiry } from "@/features/inquiry/api/inquiryApi";
import type { Inquiry, InquiryInput } from "@/features/inquiry/domain/inquiry";

// Plan SC: 문의 폼 제출 시 이름/이메일/메시지를 저장한다.
export async function submitInquiry(input: InquiryInput): Promise<Inquiry> {
  return createInquiry(input);
}
