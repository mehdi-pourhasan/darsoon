import type { ApiFailure } from "./api-failure";
import type { ApiJsonSuccess } from "./api-json-success";

export type ApiJsonResult<T> = ApiJsonSuccess<T> | ApiFailure;
