import { PostList } from "@/features/posts/components/PostList";
import { getAllPosts } from "@/features/posts/services/postService";

export default async function PostsPage() {
  const posts = await getAllPosts();

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
        모든 글
      </h1>
      <div className="mt-8">
        <PostList posts={posts} />
      </div>
    </section>
  );
}
