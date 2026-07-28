import type { Post } from "@/features/posts/domain/post";
import { PostPreviewCard } from "@/features/posts/components/PostPreviewCard";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700">
        아직 등록된 글이 없습니다.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostPreviewCard key={post.id} post={post} />
      ))}
    </div>
  );
}
