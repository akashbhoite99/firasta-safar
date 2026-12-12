import { SiteShell } from "@/components/layout/site-shell";

/** Homepage frame: the header floats over the hero image. */
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return <SiteShell headerVariant="transparent">{children}</SiteShell>;
}
