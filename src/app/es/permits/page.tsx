import type { Metadata } from "next";

import { PermitHandlingView } from "@/components/permit-handling-view";
import { permitPageEs, permitPaths } from "@/lib/permit-handling";
import { languageAlternates, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: permitPageEs.metaTitle,
  description: permitPageEs.description,
  path: permitPaths.es,
  locale: "es",
  languages: languageAlternates(permitPaths.en, permitPaths.es),
});

export default function SpanishPermitsPage() {
  return <PermitHandlingView page={permitPageEs} />;
}
