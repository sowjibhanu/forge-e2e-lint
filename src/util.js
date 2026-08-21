// BASELINE_OK marker used by the e2e suite to prove search_files works.
export function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function titleCase(input) {
  return String(input).replace(/\b\w/g, (c) => c.toUpperCase());
}
