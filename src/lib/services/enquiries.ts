/**
 * Enquiry storage (mock). Enquiries are kept in server memory, so they are lost when the server
 * restarts and nobody is notified. Replace these two functions with Supabase inserts and queries
 * before launch; nothing else needs to change.
 */
import { sampleEnquiries } from "@/data/enquiries";
import type { Enquiry } from "@/data/types";

const store: Enquiry[] = [...sampleEnquiries];

export async function saveEnquiry(input: Omit<Enquiry, "id" | "createdAt" | "status">): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  store.push(enquiry);
  return enquiry;
}

/** For the future /admin/enquiries page */
export async function listEnquiries(): Promise<Enquiry[]> {
  return [...store].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
