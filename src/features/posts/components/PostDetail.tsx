import type { Post } from "@/features/posts/domain/post";
import { formatDate } from "@/lib/formatDate";

export function PostDetail({ post }: { post: Post }) {
  return (
    <article className="mx-auto max-w-2xl px-6 py-16">
      <time className="text-sm font-medium uppercase tracking-wide text-orange-500">
        {formatDate(post.publishedAt)}
      </time>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
        {post.title}
      </h1>
      <div className="mt-8 whitespace-pre-line text-base leading-8 text-zinc-700 dark:text-zinc-300">
        {post.content}
      </div>
    </article>
  );
}
