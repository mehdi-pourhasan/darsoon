import type { ApiFailure } from "@/models/api-failure";
import type { ApiJsonSuccess } from "@/models/api-json-success";

export type ApiJsonResult<T> = ApiJsonSuccess<T> | ApiFailure;
