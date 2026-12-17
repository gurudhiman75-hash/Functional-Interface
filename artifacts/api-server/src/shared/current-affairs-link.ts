// Use the headline instead of the position so editorial reordering preserves links.
export function headlineKey(title: string) {
  let hash = 2166136261;
  for (const char of title.normalize("NFC")) {
    hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function articleHref(id: string, title?: string) {
  return "/current-affairs/article/" + encodeURIComponent(id) + (title ? "/" + headlineKey(title) : "");
}
