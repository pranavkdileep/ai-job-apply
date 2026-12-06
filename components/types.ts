export interface SessionUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  hasResume: boolean;
}

export type NoticeType = "success" | "error";

export interface Notice {
  type: NoticeType;
  text: string;
}

export type Notify = (type: NoticeType, text: string) => void;
