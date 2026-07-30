import { NextResponse } from "next/server";

// Validación básica de email
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, company, ts } = body;

    // Honeypot: campo oculto que solo los bots completan
    if (typeof company === "string" && company.trim() !== "") {
      // Respondemos OK para no darle pistas al bot, pero no enviamos nada
      return NextResponse.json({ ok: true });
    }

    // Chequeo de tiempo: un humano tarda más de 3 segundos en completar
    if (typeof ts === "number" && Date.now() - ts < 3000) {
      return NextResponse.json({ ok: true });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
    }

    // Email con formato válido
    if (!EMAIL_RE.test(email.trim())) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }

    // Límites de longitud razonables
    if (name.length > 100 || email.length > 150 || message.length > 5000) {
      return NextResponse.json({ error: "Contenido demasiado largo" }, { status: 400 });
    }

    // Filtro anti-spam: enlaces en el nombre o exceso de URLs en el mensaje
    const urlCount = (message.match(/https?:\/\//gi) || []).length;
    if (/https?:\/\//i.test(name) || urlCount > 3) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Servicio no configurado" },
        { status: 503 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM ?? "DSF Web <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? "tolma1031@gmail.com"],
        reply_to: email.trim(),
        subject: `Nueva consulta de ${name.trim()} — desarrollosinfronteras.com`,
        text: `Nombre: ${name.trim()}\nEmail: ${email.trim()}\n\nMensaje:\n${message.trim()}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "No se pudo enviar" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Error inesperado" }, { status: 500 });
  }
}
