export type MediaRaw = {
  id: number;
  name: string;
  resource_name: string;
  description: string;
  media_type_id: number;
  size: string;
  url: string;
  created_at: Date;
  updated_at: Date;
};

export type Media = {
  id: number;
  name: string;
  resourceName: string;
  description: string;
  mediaTypeId: number;
  size: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
};

export class MediaEntity {
  static fromRaw(media: MediaRaw): Media {
    return {
      id: media.id,
      name: media.name,
      resourceName: media.resource_name,
      description: media.description,
      mediaTypeId: media.media_type_id,
      size: media.size,
      url: media.url,
      createdAt: media.created_at,
      updatedAt: media.updated_at,
    };
  }

  static toRaw(media: Media): MediaRaw {
    return {
      id: media.id,
      name: media.name,
      resource_name: media.resourceName,
      description: media.description,
      media_type_id: media.mediaTypeId,
      size: media.size,
      url: media.url,
      created_at: media.createdAt,
      updated_at: media.updatedAt,
    };
  }
}
