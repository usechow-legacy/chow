import * as v from "valibot";
import { BooleanType, FieldType } from "../enums";
import { Field } from "../entities";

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
      // v.trim(),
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
      v.nonEmpty(`${config.name} cannot be empty.`),
      v.check(
        (value) => !isNaN(parseInt(value)),
        `${config.name} must be a valid number.`,
      ),
      v.transform((value) => parseInt(value)),
    );
    if (!config.required) {
      return v.union([
        v.pipe(
          v.literal(""),
          v.transform((value) => 0),
        ),
        schema,
      ]);
    }

    return schema;
  },
  [FieldType.DECIMAL_NUMBER]: (config: FieldSchemaInput) => {
    const schema = v.pipe(
      v.string(`${config.name} must be a valid number.`),
      v.nonEmpty(`${config.name} cannot be empty.`),
      v.check(
        (value) => !isNaN(parseFloat(value)),
        `${config.name} must be a valid number.`,
      ),
      v.transform((value) => parseFloat(value)),
    );
    if (!config.required) {
      return v.union([
        v.pipe(
          v.literal(""),
          v.transform((value) => 0.0),
        ),
        schema,
      ]);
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

    // return schema;
    // This allows hidden fields to not be passed in the update form
    return v.union([v.literal(""), schema]);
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

const getFieldFormatter = (field: Field) => {
  let formatter = fieldSchemas[field.type]({
    name: field.logicalName,
    required: field.required,
  });
  return formatter;
};

export const getContentValidator = (fields: Array<Field>) => {
  let schema = v.object({});
  fields?.forEach((field) => {
    schema = v.object({
      ...schema.entries,
      [field.physicalName]: getFieldFormatter(field),
    });
  });

  return schema;
};

export const deleteContentSchema = v.object({
  project: v.pipe(
    v.string("Must provide a valid project name."),
    v.trim(),
    v.nonEmpty(),
  ),
  entity: v.pipe(
    v.string("Must provide a valid entity name."),
    v.trim(),
    v.nonEmpty(),
  ),
  id: v.pipe(
    v.string("Must provide a content ID."),
    v.trim(),
    v.transform(parseInt),
  ),
});
