"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/services/newsletter";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const result = await subscribeToNewsletter(email);
    if (result.ok) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
      setError(result.error);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3.5 text-sm text-white">
        <CheckCircle2 className="size-5 shrink-0 text-sunshine" aria-hidden />
        You&apos;re on the list. Look out for handpicked stays and member-only offers.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="h-12 flex-1 rounded-full border border-white/30 bg-white/10 px-5 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-adventure px-6 text-sm font-semibold text-white transition-colors hover:bg-adventure-dark disabled:opacity-70"
        >
          {status === "submitting" ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
          ) : (
            <Send className="size-4" aria-hidden />
          )}
          Subscribe
        </button>
      </div>
      {status === "error" && (
        <p id="newsletter-error" role="alert" className="mt-2 pl-5 text-sm text-sunshine">
          {error}
        </p>
      )}
    </form>
  );
}
