"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitInquiry } from "@/features/inquiry/services/inquiryService";

const schema = z.object({
  name: z.string().min(1, "이름을 입력해 주세요"),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
  message: z.string().min(1, "메시지를 입력해 주세요"),
});

type FormValues = z.infer<typeof schema>;

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      await submitInquiry(values);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <label htmlFor="inquiry-name" className="block text-sm font-medium text-zinc-300">
          이름
        </label>
        <input
          id="inquiry-name"
          className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white outline-none focus:border-orange-500"
          {...register("name")}
        />
        {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="inquiry-email" className="block text-sm font-medium text-zinc-300">
          이메일
        </label>
        <input
          id="inquiry-email"
          type="email"
          className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white outline-none focus:border-orange-500"
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="inquiry-message" className="block text-sm font-medium text-zinc-300">
          메시지
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white outline-none focus:border-orange-500"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start rounded-full bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-400 disabled:opacity-50"
      >
        문의 보내기
      </button>
      {status === "success" && (
        <p className="text-sm text-emerald-400">문의가 접수되었습니다. 곧 답변드릴게요!</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400">전송 중 오류가 발생했습니다. 다시 시도해 주세요.</p>
      )}
    </form>
  );
}
