import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 px-6 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
          Bold Ideas, Written Down
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          생각을 멈추지 않는 사람들을 위한 공간
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-300">
          제품, 디자인, 개발에 대한 솔직한 기록을 남깁니다. 새 글이 올라올 때마다 받아보고
          싶다면 아래에서 구독해 보세요.
        </p>
        <div className="mt-10">
          <Link
            href="/posts"
            className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-400"
          >
            글 둘러보기
          </Link>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div className="relative left-1/2 aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-orange-500 to-fuchsia-600 opacity-30 sm:w-[72rem]" />
      </div>
    </section>
  );
}
