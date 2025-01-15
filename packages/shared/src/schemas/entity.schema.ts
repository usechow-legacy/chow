import * as v from "valibot";

const EntityLogicalNameSchema = v.pipe(
  v.string("Name must be a valid string."),
  v.trim(),
  v.nonEmpty("Name cannot be empty."),
  v.minLength(2, "Name must be at least 2 characters long."),
  v.maxLength(50, "Name must be at most 50 characters long."),
);

const EntityPhysicalNameSchema = v.pipe(
  v.string("Identifier must be a valid string."),
  v.trim(),
  v.nonEmpty("Identifier cannot be empty."),
  v.minLength(2, "Identifier must be at least 2 characters long."),
  v.maxLength(50, "Identifier must be at most 50 characters long."),
);

const EntityDescriptionSchema = v.union([
  v.literal(""),
  v.pipe(
    v.string("Description must be a valid string."),
    v.trim(),
    v.nonEmpty("Description cannot be empty."),
    v.minLength(1, "Description must be at least 1 character long."),
    v.maxLength(25, "Description must be at most 25 characters long."),
  ),
]);

const EntitySectionSchema = v.union(
  [
    v.literal(""),
    v.pipe(
      v.string("Section must be a valid section id."),
      v.trim(),
      v.transform(Number),
      v.number("Section must be a valid section id."),
      v.minValue(1, "Section id must be equal or greater than 1."),
    ),
  ],
  "Section must be a valid section id.",
);

export const createEntitySchema = v.object({
  logicalName: EntityLogicalNameSchema,
  physicalName: EntityPhysicalNameSchema,
  description: EntityDescriptionSchema,
  section: EntitySectionSchema,
});
export type CreateEntityInput = v.InferInput<typeof createEntitySchema>;

export const updateEntityLogicalNameSchema = v.object({
  logicalName: EntityLogicalNameSchema,
});
export type UpdateEntityLogicalNameInput = v.InferInput<
  typeof updateEntityLogicalNameSchema
>;

export const updateEntityDescriptionSchema = v.object({
  description: EntityDescriptionSchema,
});
export type UpdateEntityDescriptionInput = v.InferInput<
  typeof updateEntityDescriptionSchema
>;
