export type ApiTextSuccess = {
  ok: true;
  status: number;
  body: string;
  contentType: string | null;
  setCookie: string[];
};
