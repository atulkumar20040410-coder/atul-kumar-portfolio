import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Please complete all fields (name, email, subject, and message)." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Structured server log for Vercel Runtime Logs / observability
    console.info("[portfolio-contact]", {
      timestamp: new Date().toISOString(),
      name,
      email,
      subject,
      messageLength: message.length,
    });

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}. Your inquiry has been recorded — for immediate reply, you can also email atulkumar20040410@gmail.com.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
