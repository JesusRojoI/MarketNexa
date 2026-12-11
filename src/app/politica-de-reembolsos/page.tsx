import { LegalPage } from "@/components/LegalPage";
import { getLegalDoc } from "@/lib/legal";

export default function RefundPage() {
  const doc = getLegalDoc("politica-de-reembolsos");
  if (!doc) return null;
  return <LegalPage doc={doc} />;
}
