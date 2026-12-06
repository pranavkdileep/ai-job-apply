import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session";
import { getResumePdfMeta } from "@/lib/resumePdf";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ user: null });
    }

    const pdf = await getResumePdfMeta(user._id);

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        picture: user.picture,
        hasResume: !!user.resume,
        resumePdf: pdf
          ? { filename: pdf.filename, size: pdf.size, updatedAt: pdf.updatedAt.toISOString() }
          : null,
      },
    });
  } catch (err) {
    console.error("Session route error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
