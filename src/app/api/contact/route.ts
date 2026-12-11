import { NextResponse } from "next/server";
import { sendSystemEmail } from "@/lib/mail";
import { isLang } from "@/lib/i18n";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const company = String(body?.company || "").trim();
    let message = String(body?.message || "").trim();
    const website = String(body?.website || "").trim();
    const lang = isLang(body?.lang) ? body.lang : "es";

    // Campo señuelo para bots: si se llena, se ignora silenciosamente.
    if (website) return NextResponse.json({ success: true });

    if (!name || !email || !message || !email.includes("@")) {
      return NextResponse.json({ success: false, error: "invalid" }, { status: 400 });
    }

    if (company) {
      message = `Empresa o marca: ${company}\n\n${message}`;
    }

    await sendSystemEmail({ type: "contact", lang, to: email, name, email, message });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: "server" }, { status: 500 });
  }
}
