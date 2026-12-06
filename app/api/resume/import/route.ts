import { NextResponse } from "next/server";
import { extractText } from "unpdf";
import { getSessionUser } from "@/lib/session";
import { rateLimit } from "@/lib/rateLimit";

const MAX_PDF_BYTES = 5 * 1024 * 1024;
const MAX_RESUME_CHARS = 50_000;

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rl = rateLimit(`resume-import:${user._id}`, 10, 60_000);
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

    if (file.size > MAX_PDF_BYTES) {
      return NextResponse.json(
        { error: "Resume PDF must be under 5MB." },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json(
        { error: "Only PDF files are supported." },
        { status: 400 }
      );
    }

    let text = "";
    let pages = 0;

    try {
      const result = await extractText(new Uint8Array(await file.arrayBuffer()), {
        mergePages: true,
      });
      text = result.text;
      pages = result.totalPages;
    } catch (err) {
      console.error("PDF extraction failed:", err);
      return NextResponse.json(
        { error: "We couldn't read this PDF. It may be corrupted or password-protected." },
        { status: 422 }
      );
    }

    const cleaned = text
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    if (!cleaned) {
      return NextResponse.json(
        {
          error:
            "No selectable text found. This looks like a scanned PDF — paste the text manually instead.",
        },
        { status: 422 }
      );
    }

    if (cleaned.length > MAX_RESUME_CHARS) {
      return NextResponse.json(
        { error: `Resume is too long (max ${MAX_RESUME_CHARS} characters).` },
        { status: 400 }
      );
    }

    return NextResponse.json({
      text: cleaned,
      pages,
      characters: cleaned.length,
    });
  } catch (err) {
    console.error("Resume import error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
