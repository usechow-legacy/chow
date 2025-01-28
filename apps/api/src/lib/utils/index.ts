import * as crypto from "crypto";
import { RequestWithProjectAndEntityType } from "src/common/types";
import { EntityTypes } from "@chow/shared";

export const generateOTP = (length: number) => {
  let code = "";

  for (let i = 0; i < length; i++) {
    code += crypto.randomInt(10);
  }

  return code;
};

export const getEntityTypeFromRequest = (
  request: RequestWithProjectAndEntityType,
): EntityTypes => {
  return request.params.entity_type;
};
