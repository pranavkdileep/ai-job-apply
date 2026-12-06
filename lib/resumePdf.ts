import { Binary, ObjectId } from "mongodb";
import { connectToDatabase } from "./db";

export const MAX_RESUME_PDF_BYTES = 5 * 1024 * 1024;
export const RESUME_PDF_CONTENT_TYPE = "application/pdf";

const COLLECTION = "resume_files";

export interface ResumePdfMeta {
  filename: string;
  size: number;
  updatedAt: Date;
}

export interface ResumePdfFile extends ResumePdfMeta {
  contentType: string;
  data: Binary;
}

interface ResumePdfDoc {
  _id: ObjectId;
  userId: ObjectId;
  filename: string;
  contentType: string;
  size: number;
  data: Binary;
  uploadedAt: Date;
  updatedAt: Date;
}

export async function getResumePdfMeta(
  userId: ObjectId
): Promise<ResumePdfMeta | null> {
  const { db } = await connectToDatabase();
  const doc = await db
    .collection<ResumePdfDoc>(COLLECTION)
    .findOne({ userId }, { projection: { data: 0 } });

  if (!doc) return null;

  return {
    filename: doc.filename,
    size: doc.size,
    updatedAt: new Date(doc.updatedAt),
  };
}

export async function getResumePdf(
  userId: ObjectId
): Promise<ResumePdfFile | null> {
  const { db } = await connectToDatabase();
  const doc = await db.collection<ResumePdfDoc>(COLLECTION).findOne({ userId });

  if (!doc) return null;

  return {
    filename: doc.filename,
    contentType: doc.contentType,
    size: doc.size,
    data: doc.data,
    updatedAt: new Date(doc.updatedAt),
  };
}

export async function saveResumePdf(
  userId: ObjectId,
  file: { filename: string; size: number; data: Uint8Array }
): Promise<ResumePdfMeta> {
  const { db } = await connectToDatabase();
  const now = new Date();

  await db.collection<ResumePdfDoc>(COLLECTION).updateOne(
    { userId },
    {
      $set: {
        filename: file.filename,
        contentType: RESUME_PDF_CONTENT_TYPE,
        size: file.size,
        data: new Binary(Buffer.from(file.data)),
        updatedAt: now,
      },
      $setOnInsert: { uploadedAt: now },
    },
    { upsert: true }
  );

  return { filename: file.filename, size: file.size, updatedAt: now };
}

export async function deleteResumePdf(userId: ObjectId): Promise<boolean> {
  const { db } = await connectToDatabase();
  const result = await db.collection<ResumePdfDoc>(COLLECTION).deleteOne({ userId });
  return result.deletedCount > 0;
}
