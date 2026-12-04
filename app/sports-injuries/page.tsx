import type { Metadata } from "next";
import { site } from "@/lib/site";
import HubPage from "@/components/HubPage";
import { hubs } from "@/lib/hubs";

const hub = hubs.sports;
export const metadata: Metadata = { title: hub.metaTitle, description: hub.metaDesc, alternates: { canonical: `https://${site.domain}${hub.path}` } };
export default function Page() {
  return <HubPage hub={hub} />;
}
