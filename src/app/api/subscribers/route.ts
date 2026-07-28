import { NextResponse } from "next/server";
import { z } from "zod";
import { createSubscription } from "@/features/subscribe/services/subscriptionUseCase";
import { ApiError } from "@/lib/errors";
import { getClientKey, isRateLimited } from "@/lib/rateLimit";

const subscribeSchema = z.object({
  email: z.string().email(),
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

  const result = subscribeSchema.safeParse(body);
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

  try {
    const subscriber = createSubscription(result.data.email);
    return NextResponse.json(subscriber, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { error: { code: error.code, message: error.message } },
        { status: error.status }
      );
    }
    throw error;
  }
}
