import * as v from "valibot";

export const createMediaSchema = v.object({
  file: v.file("Must provide a file."),
  name: v.pipe(
    v.string("Name must be a valid string."),
    v.trim(),
    v.nonEmpty("Name cannot be empty."),
    v.minLength(2, "Name must be at least 3 characters long."),
    v.maxLength(255, "Name must be at most 255 characters long."),
  ),
  description: v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.maxLength(255, "Description must be at most 255 characters long."),
  ),
});

export const updateMediaSchema = v.object({
  name: v.pipe(
    v.string("Name must be a valid string."),
    v.trim(),
    v.nonEmpty("Name cannot be empty."),
    v.minLength(2, "Name must be at least 3 characters long."),
    v.maxLength(255, "Name must be at most 255 characters long."),
  ),
  description: v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.maxLength(255, "Description must be at most 255 characters long."),
  ),
});
