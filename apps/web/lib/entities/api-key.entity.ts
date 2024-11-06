export type ApiKey = {
  id: number;
  key: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
};

export type ApiKeyRaw = {
  id: number;
  api_key: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export class ApiKeyEntity {
  readonly id: number;
  readonly key: string;
  readonly name: string;
  readonly description: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: ApiKey) {
    this.id = data.id;
    this.key = data.key;
    this.name = data.name;
    this.description = data.description;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
  }

  static fromJson(data: ApiKeyRaw): ApiKeyEntity {
    return {
      id: data.id,
      key: data.api_key,
      name: data.name,
      description: data.description,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  static toJson(data: ApiKey): ApiKeyRaw {
    return {
      id: data.id,
      api_key: data.key,
      name: data.name,
      description: data.description,
      created_at: data.createdAt.toISOString(),
      updated_at: data.updatedAt.toISOString(),
    };
  }
}
