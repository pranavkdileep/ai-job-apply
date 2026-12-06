import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { rateLimit } from "@/lib/rateLimit";
import {
  deleteResumePdf,
  getResumePdf,
  saveResumePdf,
  MAX_RESUME_PDF_BYTES,
} from "@/lib/resumePdf";

function safeFilename(name: string): string {
  const cleaned = name.replace(/[^\w.-]+/g, "_").slice(0, 120);
  return cleaned || "resume.pdf";
}

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const file = await getResumePdf(user._id);
    if (!file) {
      return NextResponse.json({ error: "No resume PDF saved." }, { status: 404 });
    }

    return new NextResponse(new Uint8Array(file.data.value()), {
      headers: {
        "Content-Type": file.contentType,
        "Content-Length": String(file.size),
        "Content-Disposition": `attachment; filename="${safeFilename(file.filename)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rl = rateLimit(`resume-pdf:${user._id}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "A PDF file is required." }, { status: 400 });
    }

    if (file.size === 0) {
      return NextResponse.json({ error: "The PDF is empty." }, { status: 400 });
    }

    if (file.size > MAX_RESUME_PDF_BYTES) {
      return NextResponse.json({ error: "Resume PDF must be under 5MB." }, { status: 400 });
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are supported." }, { status: 400 });
    }

    const filename = safeFilename(file.name || "resume.pdf");
    const meta = await saveResumePdf(user._id, {
      filename,
      size: file.size,
      data: new Uint8Array(await file.arrayBuffer()),
    });

    return NextResponse.json({ success: true, pdf: meta });
  } catch (err) {
    console.error("Resume PDF save error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rl = rateLimit(`resume-pdf:${user._id}`, 10, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const deleted = await deleteResumePdf(user._id);
    return NextResponse.json({ success: true, deleted });
  } catch (err) {
    console.error("Resume PDF delete error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
