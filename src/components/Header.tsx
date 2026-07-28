import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          BOLD<span className="text-orange-500">.</span>
        </Link>
        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-orange-500">
            홈
          </Link>
          <Link href="/posts" className="hover:text-orange-500">
            글
          </Link>
        </nav>
      </div>
    </header>
  );
}
