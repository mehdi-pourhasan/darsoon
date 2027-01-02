import { DEFAULT_API_INTERNAL_URL } from "../../constants/api";

export function apiBaseUrl() {
  const configured = process.env.API_INTERNAL_URL;
  return configured === undefined ? DEFAULT_API_INTERNAL_URL : configured;
}
