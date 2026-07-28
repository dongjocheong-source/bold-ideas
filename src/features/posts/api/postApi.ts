import type { Post } from "@/features/posts/domain/post";
import { mockPosts } from "@/features/posts/api/mockData";
import { ApiError } from "@/lib/errors";

// Design Ref: §4 API Specification — mock implementation of GET /api/posts, /api/posts/:slug.
// Swap the body of these functions for bkend.ai REST calls (src/lib/bkend.ts) later;
// the function signatures are the contract the Application layer depends on.

export async function fetchPosts(): Promise<Post[]> {
  return [...mockPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function fetchPostBySlug(slug: string): Promise<Post> {
  const post = mockPosts.find((p) => p.slug === slug);
  if (!post) {
    throw new ApiError(404, "NOT_FOUND", `Post not found: ${slug}`);
  }
  return post;
}
