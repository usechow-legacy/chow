import { createParamDecorator, ExecutionContext, UnprocessableEntityException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { EntityTypes, RequestEntity } from "src/common/types";

export const EntityTypeDecorator = createParamDecorator(
  (data: null, ctx: ExecutionContext) => {
    const request: RequestEntity = ctx.switchToHttp().getRequest();
    return request.entityType;
  }
);

export const ExcludeEntityType = Reflector.createDecorator<EntityTypes>();
