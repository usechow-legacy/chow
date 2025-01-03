import * as v from "valibot";

export const createSectionSchema = v.object({
  logicalName: v.pipe(
    v.string("Name must be a valid string."),
    v.trim(),
    v.nonEmpty("Name cannot be empty."),
    v.minLength(2, "Name must be at least 2 characters long."),
    v.maxLength(50, "Name must be at most 50 characters long."),
  ),
  physicalName: v.pipe(
    v.string("Identifier must be a valid string."),
    v.trim(),
    v.nonEmpty("Identifier cannot be empty."),
    v.minLength(2, "Identifier must be at least 2 characters long."),
    v.maxLength(50, "Identifier must be at most 50 characters long."),
  ),
});
