export type BffForwardInput = {
  path: string;
  method: string;
  body: string | FormData | null;
  search: string | null;
  requireSession: boolean;
};
