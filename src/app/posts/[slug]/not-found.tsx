import Link from "next/link";

export default function PostNotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
        글을 찾을 수 없습니다
      </h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        요청하신 글이 삭제되었거나 존재하지 않습니다.
      </p>
      <Link
        href="/posts"
        className="mt-8 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950"
      >
        글 목록으로 돌아가기
      </Link>
    </section>
  );
}
