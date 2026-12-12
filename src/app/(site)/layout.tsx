import { SiteShell } from "@/components/layout/site-shell";

/** Frame for every page except the homepage: solid Ocean Blue header above the content. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell headerVariant="solid">{children}</SiteShell>;
}
