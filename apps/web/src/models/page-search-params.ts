export type ConfirmEmailSearchParams = {
  userId: string | string[] | undefined;
  token: string | string[] | undefined;
};

export type ResetPasswordSearchParams = {
  email: string | string[] | undefined;
  token: string | string[] | undefined;
};
