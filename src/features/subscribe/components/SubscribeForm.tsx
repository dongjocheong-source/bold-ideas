"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { subscribe } from "@/features/subscribe/services/subscribeService";
import { ApiError } from "@/lib/errors";

const schema = z.object({
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
});

type FormValues = z.infer<typeof schema>;

export function SubscribeForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async ({ email }) => {
    setStatus("idle");
    try {
      await subscribe(email);
      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof ApiError && error.code === "CONFLICT"
          ? "이미 구독 중인 이메일입니다."
          : "구독 처리 중 오류가 발생했습니다. 다시 시도해 주세요."
      );
    }
  });

  return (
    <div className="mx-auto max-w-md">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="subscribe-email" className="sr-only">
            이메일
          </label>
          <input
            id="subscribe-email"
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-full border border-zinc-300 px-5 py-3 text-sm outline-none focus:border-orange-500 dark:border-zinc-700 dark:bg-zinc-900"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 px-2 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-950"
        >
          구독하기
        </button>
      </form>
      {status === "success" && (
        <p className="mt-2 text-center text-sm text-emerald-600">구독해주셔서 감사합니다!</p>
      )}
      {status === "error" && (
        <p className="mt-2 text-center text-sm text-red-500">{serverMessage}</p>
      )}
    </div>
  );
}
