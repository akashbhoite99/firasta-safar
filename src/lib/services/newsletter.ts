/**
 * Newsletter sign-up.
 * MOCK: no backend is connected yet, so this only validates the address and resolves.
 * Replace the body with a Supabase insert (or an email provider call) when the backend is ready.
 */
export type NewsletterResult = { ok: true } | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim());
}

export async function subscribeToNewsletter(email: string): Promise<NewsletterResult> {
  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { ok: true };
}
