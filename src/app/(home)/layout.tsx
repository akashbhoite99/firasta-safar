import { SiteShell } from "@/components/layout/site-shell";

/** Homepage frame: same white header as every other page. */
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
