/** Encode object as application/x-www-form-urlencoded body for /connect/token. */
export function toFormBody(
  data: Record<string, string | number | undefined | null>,
): string {
  const parts: string[] = [];
  for (const key of Object.keys(data)) {
    const value = data[key];
    if (value !== undefined && value !== null && value !== "") {
      parts.push(
        `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
      );
    }
  }
  return parts.join("&");
}
