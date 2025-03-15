import * as v from "valibot";
import { FieldType, RelationType } from "../enums";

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
const TargetEntitySchema = v.pipe(v.string(), v.trim(), v.nonEmpty());
const DisplayFieldSchema = v.pipe(v.string(), v.trim(), v.nonEmpty());
const RelationTypeSchema = v.union([
  v.literal(RelationType.ONE_TO_ONE),
  v.literal(RelationType.ONE_TO_MANY),
  v.literal(RelationType.MANY_TO_MANY),
]);

const CommonSchema = v.object({
  logicalName: LogicalNameSchema,
  physicalName: PhysicalNameSchema,
  description: DescriptionSchema,
  required: RequiredSchema,
});

export const CreateFieldSchema = v.variant("fieldType", [
  v.object({
    ...CommonSchema.entries,
    fieldType: v.union([
      v.literal(FieldType.TEXT),
      v.literal(FieldType.RICH_TEXT),
      v.literal(FieldType.EMAIL),
      v.literal(FieldType.HIDDEN_TEXT),
      v.literal(FieldType.DATE),
    ]),
    placeholder: PlaceholderSchema,
  }),
  v.object({
    ...CommonSchema.entries,
    fieldType: v.literal(FieldType.NUMBER),
    isDecimal: IsDecimalSchema,
    placeholder: PlaceholderSchema,
  }),
  v.object({
    ...CommonSchema.entries,
    fieldType: v.literal(FieldType.MEDIA),
    hasMultipleValues: HasMultipleValuesSchema,
  }),
  v.object({
    ...CommonSchema.entries,
    fieldType: v.literal(FieldType.RELATION),
    targetEntity: TargetEntitySchema,
    displayField: DisplayFieldSchema,
    relationType: RelationTypeSchema,
  }),
]);

export type CreateFieldInput = v.InferInput<typeof CreateFieldSchema>;

export const UpdateFieldSchema = CreateFieldSchema;
export type UpdateFieldInput = v.InferInput<typeof UpdateFieldSchema>;

export const DeleteFieldSchema = v.object({
  field: v.string("Must provide a field physical name."),
});
export type DeleteFieldInput = v.InferInput<typeof DeleteFieldSchema>;
