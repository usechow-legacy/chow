export type MediaRaw = {
  id: number;
  name: string;
  resource_name: string;
  description: string;
  media_type_id: number;
  created_at: Date;
  updated_at: Date;
  size: string;
  url: string;
};

export type Media = {
  id: number;
  name: string;
  resourceName: string;
  description: string;
  mediaTypeId: number;
  createdAt: Date;
  updatedAt: Date;
  size: string;
  url: string;
};

export default class MediaEntity {
  readonly id: number;
  readonly name: string;
  readonly resource_name: string;
  readonly description: string;
  readonly mediaTypeId: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly size: string;
  readonly url: string;

  constructor(entity: MediaEntity) {
    this.id = entity.id;
    this.name = entity.name;
    this.resource_name = entity.resource_name;
    this.description = entity.description;
    this.mediaTypeId = entity.mediaTypeId;
    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
    this.size = entity.size;
    this.url = entity.url;
  }

  static fromJson(raw: MediaRaw): Media {
    return {
      id: raw.id,
      name: raw.name,
      resourceName: raw.resource_name,
      description: raw.description,
      mediaTypeId: raw.media_type_id,
      createdAt: raw.created_at,
      updatedAt: raw.updated_at,
      size: raw.size,
      url: raw.url,
    };
  }

  static toJson(entity: Media): MediaRaw {
    return {
      id: entity.id,
      name: entity.name,
      resource_name: entity.resourceName,
      description: entity.description,
      media_type_id: entity.mediaTypeId,
      created_at: entity.createdAt,
      updated_at: entity.updatedAt,
      size: entity.size,
      url: entity.url,
    };
  }
}
