import { CanActivate, ExecutionContext, Injectable, InternalServerErrorException, UnprocessableEntityException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { FastifyRequest } from "fastify";
import { Observable } from "rxjs";
import { EntityTypes, RequestEntity } from "src/common/types";
import { ExcludeEntityType } from "src/utils/entity.decorator";



@Injectable()
export class EntityTypeGuard implements CanActivate {
  constructor (private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const request: RequestEntity = context.switchToHttp().getRequest();
    const entity_type = request.params.entity_type;

    if (entity_type != 'models' && entity_type != 'pages') {
      throw new UnprocessableEntityException({
        message: 'Invalid entity type',
        response: [
          "entity type must be 'models' or 'pages'"
        ],
        input: {
          entity_type
        }
      });
    }

    const exclude = this.reflector.get(ExcludeEntityType, context.getHandler());
    if (exclude && exclude === entity_type) {
      throw new UnprocessableEntityException({
        message: 'Endpoint not allowed with current entity type',
        respone: [
          `cannot use this endpoint with entity type '${entity_type}'`
        ]
      });
    }

    return true;
  }
}