import type { ApiFailure } from "./api-failure";
import type { ApiTextSuccess } from "./api-text-success";

export type ApiTextResult = ApiTextSuccess | ApiFailure;
