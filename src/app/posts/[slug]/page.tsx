import { notFound } from "next/navigation";
import { PostDetail } from "@/features/posts/components/PostDetail";
import { getPostBySlug } from "@/features/posts/services/postService";
import { ApiError } from "@/lib/errors";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await getPostBySlug(slug).catch((error) => {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  });

  return <PostDetail post={post} />;
}
