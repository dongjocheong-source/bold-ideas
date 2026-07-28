import { NextResponse } from "next/server";
import { getAllPosts } from "@/features/posts/services/postService";

// Design Ref: §4.2 — list response omits `content` (full body is fetched via
// GET /api/posts/:slug only), keeping the list payload lightweight.
export async function GET() {
  const posts = await getAllPosts();
  const summaries = posts.map((post) => {
    const { id, title, slug, excerpt, publishedAt } = post;
    return { id, title, slug, excerpt, publishedAt };
  });
  return NextResponse.json({ data: summaries, pagination: { total: summaries.length } });
}
