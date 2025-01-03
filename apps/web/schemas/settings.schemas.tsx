import * as v from "valibot";

export const createApiKeySchema = v.object({
  name: v.pipe(
    v.string("Name must be a valid string."),
    v.trim(),
    v.nonEmpty("Name is required."),
    v.minLength(3, "Name must be at least 3 characters long."),
    v.maxLength(255, "Name must be at most 255 characters long."),
  ),
  description: v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description is required."),
    v.minLength(3, "Description must be at least 3 characters long."),
    v.maxLength(100, "Description must be at most 100 characters long."),
  ),
});
