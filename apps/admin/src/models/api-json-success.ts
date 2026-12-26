export type ApiJsonSuccess<T> = {
  ok: true;
  status: number;
  data: T;
  setCookie: string[];
};
