import { Hero } from "@/features/home/components/Hero";
import { PostList } from "@/features/posts/components/PostList";
import { SubscribeForm } from "@/features/subscribe/components/SubscribeForm";
import { getLatestPosts } from "@/features/posts/services/postService";

export default async function Home() {
  const latestPosts = await getLatestPosts(3);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
          최신 글
        </h2>
        <div className="mt-8">
          <PostList posts={latestPosts} />
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50 px-6 py-16 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
            새 글 소식 받아보기
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            이메일만 남겨주시면 새 글이 올라올 때마다 알려드려요.
          </p>
          <div className="mt-6">
            <SubscribeForm />
          </div>
        </div>
      </section>
    </>
  );
}
