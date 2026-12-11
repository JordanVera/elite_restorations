import type { Metadata } from "next";

import { EmergencyWaterView } from "@/components/emergency-water-view";
import { emergencyWaterEn, emergencyWaterPath, emergencyWaterPathEs } from "@/lib/emergency-water";
import { languageAlternates, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: emergencyWaterEn.metaTitle,
  description: emergencyWaterEn.description,
  path: emergencyWaterPath,
  image: "/images/services/water-damage-restoration.jpg",
  languages: languageAlternates(emergencyWaterPath, emergencyWaterPathEs),
});

export default function EmergencyWaterDamagePage() {
  return <EmergencyWaterView locale="en" />;
}
