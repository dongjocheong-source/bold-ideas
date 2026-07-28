import { InquiryForm } from "@/features/inquiry/components/InquiryForm";

export function Footer() {
  return (
    <footer className="bg-zinc-950 px-6 py-16 text-white">
      <div className="mx-auto grid max-w-5xl gap-12 sm:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">문의하기</h2>
          <p className="mt-2 text-sm text-zinc-400">
            협업 제안이나 궁금한 점이 있다면 언제든 남겨주세요.
          </p>
          <div className="mt-6">
            <InquiryForm />
          </div>
        </div>
        <div className="flex flex-col justify-end text-sm text-zinc-500 sm:items-end sm:text-right">
          <p>© {new Date().getFullYear()} BOLD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
