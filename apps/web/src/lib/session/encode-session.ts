export function encodeSession(cookieHeader: string) {
  return Buffer.from(cookieHeader, "utf8").toString("base64url");
}

export function decodeSession(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}
