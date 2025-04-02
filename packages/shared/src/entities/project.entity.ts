export type ProjectRaw = {
  id: number;
  logical_name: string;
  physical_name: string;
  active: boolean;
  api_key: string;
  logo?: {
    id: number;
    name: string;
    path: string;
  };
  admins: Array<{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }>;
};

export type Project = {
  id: number;
  logicalName: string;
  physicalName: string;
  active: boolean;
  apiKey: string;
  logo?: {
    id: number;
    name: string;
    path: string;
  };
  admins: Array<{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
  }>;
};

export class ProjectEntity {
  static fromJson(entity: ProjectRaw): Project {
    return {
      id: entity.id,
      logicalName: entity.logical_name,
      physicalName: entity.physical_name,
      active: entity.active,
      apiKey: entity.api_key,
      logo: entity.logo && {
        id: entity.logo.id,
        name: entity.logo.name,
        path: entity.logo.path,
      },
      admins: entity.admins.map((admin) => ({
        id: admin.id,
        firstname: admin.firstname,
        lastname: admin.lastname,
        email: admin.email,
      })),
    };
  }

  static toRaw(entity: Project): ProjectRaw {
    return {
      id: entity.id,
      logical_name: entity.logicalName,
      physical_name: entity.physicalName,
      active: entity.active,
      api_key: entity.apiKey,
      logo: entity.logo && {
        id: entity.logo.id,
        name: entity.logo.name,
        path: entity.logo.path,
      },
      admins: entity.admins.map((admin) => ({
        id: admin.id,
        firstname: admin.firstname,
        lastname: admin.lastname,
        email: admin.email,
      })),
    };
  }
}
