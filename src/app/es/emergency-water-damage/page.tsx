import type { Metadata } from "next";

import { EmergencyWaterView } from "@/components/emergency-water-view";
import { emergencyWaterEs, emergencyWaterPath, emergencyWaterPathEs } from "@/lib/emergency-water";
import { languageAlternates, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: emergencyWaterEs.metaTitle,
  description: emergencyWaterEs.description,
  path: emergencyWaterPathEs,
  locale: "es",
  image: "/images/services/water-damage-restoration.jpg",
  languages: languageAlternates(emergencyWaterPath, emergencyWaterPathEs),
});

export default function SpanishEmergencyWaterDamagePage() {
  return <EmergencyWaterView locale="es" />;
}
