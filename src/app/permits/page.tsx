import type { Metadata } from "next";

import { PermitHandlingView } from "@/components/permit-handling-view";
import { permitPageEn, permitPaths } from "@/lib/permit-handling";
import { languageAlternates, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: permitPageEn.metaTitle,
  description: permitPageEn.description,
  path: permitPaths.en,
  languages: languageAlternates(permitPaths.en, permitPaths.es),
});

export default function PermitsPage() {
  return <PermitHandlingView page={permitPageEn} />;
}
