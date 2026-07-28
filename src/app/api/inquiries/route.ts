import { NextResponse } from "next/server";
import { z } from "zod";
import { createInquiry } from "@/features/inquiry/services/inquiryUseCase";
import { getClientKey, isRateLimited } from "@/lib/rateLimit";

const inquirySchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(1),
});

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { error: { code: "RATE_LIMITED", message: "Too many requests" } },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Invalid JSON body" } },
      { status: 400 }
    );
  }

  const result = inquirySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid input",
          details: { fieldErrors: result.error.flatten().fieldErrors },
        },
      },
      { status: 400 }
    );
  }

  const inquiry = createInquiry(result.data);
  return NextResponse.json(inquiry, { status: 201 });
}
