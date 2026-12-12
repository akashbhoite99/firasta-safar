import { SiteShell } from "@/components/layout/site-shell";

/** Frame for every page except the homepage: white header above the content. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
