import Link from "next/link";
import type { Post } from "@/features/posts/domain/post";
import { formatDate } from "@/lib/formatDate";

export function PostPreviewCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
    >
      <time className="text-xs font-medium uppercase tracking-wide text-orange-500">
        {formatDate(post.publishedAt)}
      </time>
      <h3 className="mt-3 text-xl font-bold text-zinc-950 group-hover:text-orange-500 dark:text-white">
        {post.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {post.excerpt}
      </p>
      <span className="mt-4 text-sm font-semibold text-zinc-950 dark:text-white">
        더 읽기 →
      </span>
    </Link>
  );
}
