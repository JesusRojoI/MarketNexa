import { LegalPage } from "@/components/LegalPage";
import { getLegalDoc } from "@/lib/legal";

export default function PrivacyPage() {
  const doc = getLegalDoc("aviso-de-privacidad");
  if (!doc) return null;
  return <LegalPage doc={doc} />;
}
