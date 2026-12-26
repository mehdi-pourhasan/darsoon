import type { ApiFailure } from "@/models/api-failure";
import type { ApiTextSuccess } from "@/models/api-text-success";

export type ApiTextResult = ApiTextSuccess | ApiFailure;
