import * as v from "valibot";

const FileSchema = v.file("Must provide a file.");

const NameSchema = v.pipe(
  v.string("Name must be a valid string."),
  v.trim(),
  v.nonEmpty("Name cannot be empty"),
  v.minLength(3, "Name must be at least 3 characters long."),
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

export const uploadMediaSchema = v.object({
  file: FileSchema,
  name: NameSchema,
  description: DescriptionSchema,
});
export type UploadMediaInput = v.InferInput<typeof uploadMediaSchema>;

export const updateMediaSchema = v.object({
  name: NameSchema,
  description: DescriptionSchema,
});
export type UpdateMediaInput = v.InferInput<typeof updateMediaSchema>;

export const deleteMediaSchema = v.object({
  project: v.pipe(
      v.string("Must provide a valid project name."),
      v.trim(),
      v.nonEmpty(),
    ),
    id: v.pipe(
      v.string("Must provide a content ID."),
      v.trim(),
      v.transform(parseInt),
    ),
});
