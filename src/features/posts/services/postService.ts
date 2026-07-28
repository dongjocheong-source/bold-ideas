import type { Post } from "@/features/posts/domain/post";
import { fetchPostBySlug, fetchPosts } from "@/features/posts/api/postApi";

// Plan SC: 글 목록/상세 탐색 정상 동작 — Application layer orchestrates Infrastructure for the UI.

export async function getLatestPosts(limit = 3): Promise<Post[]> {
  const posts = await fetchPosts();
  return posts.slice(0, limit);
}

export async function getAllPosts(): Promise<Post[]> {
  return fetchPosts();
}

export async function getPostBySlug(slug: string): Promise<Post> {
  return fetchPostBySlug(slug);
}
