import * as v from "valibot";

export const updateModelSectionSchema = v.object({
  section: v.number("Section ID must be a valid number."),
});
