import * as v from "valibot";

const FileSchema = v.file("Must provide a file.");

const NameSchema = v.pipe(
  v.string("Name must be a valid string."),
  v.trim(),
  v.nonEmpty("Name cannot be empty"),
  v.minLength(2, "Name must be at least 2 characters long."),
  v.maxLength(255, "Name must be at most 255 characters long."),
);

const DescriptionSchema = v.union([
  v.literal(""),
  v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.minLength(1, "Description must be at least 1 character long."),
    v.maxLength(255, "Description must be at most 255 characters long."),
  ),
]);

export const createMediaSchema = v.object({
  file: FileSchema,
  name: NameSchema,
  description: DescriptionSchema,
});
export type CreateMediaInput = v.InferInput<typeof createMediaSchema>;
