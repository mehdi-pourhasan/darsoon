export type ApiRequestInput = {
  path: string;
  method: string;
  body: string | null;
  cookie: string | null;
  contentType: string | null;
  search: string | null;
};
