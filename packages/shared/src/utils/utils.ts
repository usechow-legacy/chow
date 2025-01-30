import slugify from "slugify";

export function getValueSlug(value: string): string {
  if (!value || value === "") {
    return "";
  }

  return slugify(value.replaceAll(" ", "_").toLowerCase(), {
    remove: /[^a-z0-9_]/g,
    trim: true,
  });
}
