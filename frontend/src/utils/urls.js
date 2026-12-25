export function uploadUrl(relativePath) {
  if (!relativePath) return "";
  return `/uploads/${relativePath}`;
}
