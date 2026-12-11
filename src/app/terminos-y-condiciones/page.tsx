import { LegalPage } from "@/components/LegalPage";
import { getLegalDoc } from "@/lib/legal";

export default function TermsPage() {
  const doc = getLegalDoc("terminos-y-condiciones");
  if (!doc) return null;
  return <LegalPage doc={doc} />;
}
