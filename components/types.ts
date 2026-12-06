export interface ResumePdfInfo {
  filename: string;
  size: number;
  updatedAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  hasResume: boolean;
  resumePdf: ResumePdfInfo | null;
}

export type NoticeType = "success" | "error";

export interface Notice {
  type: NoticeType;
  text: string;
}

export type Notify = (type: NoticeType, text: string) => void;
