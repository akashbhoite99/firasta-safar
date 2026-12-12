import { Container } from "@/components/ui/container";

/** Placeholder matching the photo banner's size, shown while a destination or collection loads */
export function PageBannerSkeleton() {
  return (
    <div className="bg-ocean-deep" role="status" aria-label="Loading">
      <Container className="py-16 sm:py-24">
        <div className="h-4 w-48 animate-pulse rounded bg-white/15" />
        <div className="mt-6 h-3 w-24 animate-pulse rounded bg-white/15" />
        <div className="mt-3 h-12 w-72 max-w-full animate-pulse rounded-lg bg-white/15" />
        <div className="mt-5 h-5 w-full max-w-xl animate-pulse rounded bg-white/10" />
        <div className="mt-2 h-5 w-2/3 max-w-md animate-pulse rounded bg-white/10" />
      </Container>
    </div>
  );
}
