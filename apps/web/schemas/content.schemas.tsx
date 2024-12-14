import * as v from "valibot";
import { BooleanType, FieldType } from "@/lib/enums/field-type.enum";

type FieldSchemaInput = {
  name: string;
  required: boolean;
};

export const fieldSchemas = {
  [FieldType.TEXT]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid string.`),
      v.trim(),
      v.nonEmpty(`${config.name} cannot be empty.`),
    );
    if (!config.required) {
      return v.union([v.literal(""), schema]);
    }

    return schema;
  },
  [FieldType.UUID]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid string.`),
      v.trim(),
      v.nonEmpty(`${config.name} cannot be empty.`),
      v.regex(/^(?!-)((?:[a-z0-9]+-?)+)(?<!-)$/),
    );
    if (!config.required) {
      return v.union([v.literal(""), schema]);
    }

    return schema;
  },
  [FieldType.RICH_TEXT]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      // v.string(`${config.name} must be a valid string.`),
      v.any(),
      v.trim(),
      v.nonEmpty(`${config.name} cannot be empty.`),
    );
    if (!config.required) {
      return v.union([v.literal(""), schema]);
    }

    return schema;
  },
  [FieldType.EMAIL]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid email address.`),
      v.trim(),
      v.email(`${config.name} must be a valid email address.`),
    );
    if (!config.required) {
      return v.union([v.literal(""), schema]);
    }

    return schema;
  },
  [FieldType.NUMBER]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid number.`),
      v.check((value) => !isNaN(parseInt(value)), `${config.name} must be a valid number.`),
      v.nonEmpty(`${config.name} cannot be empty.`),
      v.transform((value) => parseInt(value)),
    );
    if (!config.required) {
      return v.union([v.literal(0), schema]);
    }

    return schema;
  },
  [FieldType.DECIMAL_NUMBER]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid number.`),
      v.check((value) => !isNaN(parseInt(value)), `${config.name} must be a valid number.`),
      v.nonEmpty(`${config.name} cannot be empty.`),
      v.transform((value) => parseFloat(value)),
    );
    if (!config.required) {
      return v.union([v.literal(0), schema]);
    }

    return schema;
  },
  [FieldType.DATE]: (config: FieldSchemaInput) => {
    const schema = v.date(`${config.name} must be a valid date.`);
    if (!config.required) {
      return v.optional(schema);
    }

    return schema;
  },
  [FieldType.HIDDEN_TEXT]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid string.`),
      v.trim(),
      v.nonEmpty(`${config.name} cannot be empty.`),
    );
    if (!config.required) {
      return v.union([v.literal(""), schema]);
    }

    return schema;
  },
  [FieldType.MEDIA]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(),
      v.trim(),
      v.transform((value) => value.split(",").map((id) => parseInt(id))),
    );
    if (!config.required) {
      return v.optional(schema);
    }

    return schema;
  },
  [FieldType.RELATION]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(),
      v.trim(),
      v.transform((value) => value.split(",").map((id) => parseInt(id))),
    );
    if (!config.required) {
      return v.optional(schema);
    }

    return schema;
  },
  [FieldType.BOOLEAN]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid boolean value.`),
      v.trim(),
      v.transform((value) => value === BooleanType.TRUE),
    );

    return schema;
  },
};

export const deleteContentSchema = v.object({ id: v.number("Must provide a content ID.") });
