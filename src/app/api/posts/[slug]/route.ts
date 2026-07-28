import { NextResponse } from "next/server";
import { getPostBySlug } from "@/features/posts/services/postService";
import { ApiError } from "@/lib/errors";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return NextResponse.json({ data: post });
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
