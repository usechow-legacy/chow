import * as v from "valibot";

const LogicalNameSchema = v.pipe(
  v.string("Name must be a valid string."),
  v.trim(),
  v.nonEmpty("Name cannot be empty."),
  v.minLength(2, "Name must be at least 2 characters long."),
  v.maxLength(50, "Name must be at most 50 characters long."),
);

const PhysicalNameSchema = v.pipe(
  v.string("Identifier must be a valid string."),
  v.trim(),
  v.nonEmpty("Identifier cannot be empty."),
  v.minLength(2, "Identifier must be at least 2 characters long."),
  v.maxLength(50, "Identifier must be at most 50 characters long."),
);

const DescriptionSchema = v.optional(
  v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.minLength(1, "Description must be at least 1 character long."),
    v.maxLength(50, "Description must be at most 50 characters long."),
  ),
);

const PlaceholderSchema = v.optional(
  v.pipe(
    v.string("Placeholder must be a valid string."),
    v.trim(),
    v.minLength(3, "Placeholder must be at least 3 characters long."),
    v.maxLength(50, "Placeholder must be at most 50 characters long."),
  ),
);

export const createFieldSchema = v.object({
  logicalName: LogicalNameSchema,
  physicalName: PhysicalNameSchema,
  description: DescriptionSchema,
  placeholder: PlaceholderSchema,
  required: v.boolean(),
  multipleValues: v.boolean("Is multiple must be a boolean."),
  isDecimal: v.optional(v.boolean()),
  sourceField: v.optional(v.unknown(), v.transform(Number)),
});
export type CreateFieldInput = v.InferInput<typeof createFieldSchema>;

export const updateFieldSchema = createFieldSchema;
export type UpdateFieldInput = v.InferInput<typeof updateFieldSchema>;

export const deleteFieldSchema = v.object({ field: v.string("Must provide a field physical name.") });
