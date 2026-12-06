import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionUser } from "@/lib/session";
import { connectToDatabase } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";

const APPLICATION_STATUSES = [
  "sent",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
] as const;

type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

interface ApplicationDoc {
  _id: ObjectId;
  recipientEmail: string;
  subject: string;
  body?: string;
  status?: string;
  resumeAttached?: boolean;
  gmailMessageId?: string;
  sentAt?: Date;
  updatedAt?: Date;
}

function isStatus(value: unknown): value is ApplicationStatus {
  return (
    typeof value === "string" &&
    (APPLICATION_STATUSES as readonly string[]).includes(value)
  );
}

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { db } = await connectToDatabase();
    const docs = await db
      .collection<ApplicationDoc>("applications")
      .find({ userId: user._id })
      .sort({ sentAt: -1 })
      .limit(200)
      .project({ body: 0 })
      .toArray();

    const applications = docs.map((doc) => {
      const sentAt = doc.sentAt ? new Date(doc.sentAt) : null;
      return {
        id: doc._id.toString(),
        recipientEmail: doc.recipientEmail || "",
        subject: doc.subject || "",
        status: isStatus(doc.status) ? doc.status : "sent",
        resumeAttached: Boolean(doc.resumeAttached),
        sentAt: sentAt ? sentAt.toISOString() : null,
      };
    });

    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const stats = {
      total: applications.length,
      last7Days: applications.filter(
        (a) => a.sentAt && new Date(a.sentAt).getTime() >= weekAgo
      ).length,
      withResume: applications.filter((a) => a.resumeAttached).length,
      interviews: applications.filter((a) => a.status === "interview").length,
      offers: applications.filter((a) => a.status === "offer").length,
    };

    return NextResponse.json({ applications, stats });
  } catch (err) {
    console.error("Applications fetch error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rl = rateLimit(`applications:${user._id}`, 60, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const { id, status } = (await req.json()) as { id?: string; status?: string };

    if (!id || !ObjectId.isValid(id) || !isStatus(status)) {
      return NextResponse.json(
        { error: "A valid application id and status are required." },
        { status: 400 }
      );
    }

    const { db } = await connectToDatabase();
    const result = await db.collection("applications").updateOne(
      { _id: new ObjectId(id), userId: user._id },
      { $set: { status, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Application not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, status });
  } catch (err) {
    console.error("Application update error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
