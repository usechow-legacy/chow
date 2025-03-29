import * as v from "valibot";
import { RelationType } from "../enums";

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

const DescriptionSchema = v.union([
  v.literal(""),
  v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.minLength(1, "Description must be at least 1 character long."),
    v.maxLength(25, "Description must be at most 25 characters long."),
  ),
]);

const FieldTypeSchema = v.pipe(
  v.string("Select a valid field type."),
  v.trim(),
  v.check((input) => !isNaN(Number(input))),
);

const PlaceholderSchema = v.union([
  v.literal(""),
  v.pipe(
    v.string("Placeholder must be a valid string."),
    v.trim(),
    v.nonEmpty("Placeholder cannot be empty."),
    v.minLength(1, "Placeholder must be at least 1 character long."),
    v.maxLength(64, "Placeholder must be at most 64 characters long."),
  ),
]);

const RequiredSchema = v.boolean();
const IsDecimalSchema = v.boolean();
const HasMultipleValuesSchema = v.boolean();

const TargetEntitySchema = v.optional(
  v.pipe(v.string("Select a valid entity."), v.trim()),
);

const DisplayFieldSchema = v.optional(
  v.pipe(v.string("Select a valid field."), v.trim()),
);

const RelationTypeSchema = v.optional(v.enum(RelationType));

export const createFieldSchema = v.object({
  logicalName: LogicalNameSchema,
  physicalName: PhysicalNameSchema,
  fieldType: FieldTypeSchema,
  description: DescriptionSchema,
  placeholder: PlaceholderSchema,
  required: RequiredSchema,
  isDecimal: IsDecimalSchema,
  hasMultipleValues: HasMultipleValuesSchema,
  targetEntity: TargetEntitySchema,
  displayField: DisplayFieldSchema,
  relationType: RelationTypeSchema,
});
export type CreateFieldInput = v.InferInput<typeof createFieldSchema>;

export const updateFieldSchema = createFieldSchema;
export type UpdateFieldInput = v.InferInput<typeof updateFieldSchema>;

export const deleteFieldSchema = v.object({
  field: v.string("Must provide a field physical name."),
});
