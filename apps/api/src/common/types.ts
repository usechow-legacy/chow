import { FastifyRequest } from 'fastify';
import { Project } from 'src/projects/entities';

export type RequestEntity = FastifyRequest & {
  params: {
    entity_type?: EntityTypes;
  };
  entityType: EntityTypes;
};

export type RequestWithProjectAndEntityType = RequestEntity & {
  project: Project;
};

export type EntityTypes = 'models' | 'pages';
