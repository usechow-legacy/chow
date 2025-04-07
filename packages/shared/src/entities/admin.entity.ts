export type Admin = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
  clientId?: string;
  createdAt: string;
  updatedAt: string;
};

export type AdminRaw = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
  client_id?: string;
  created_at: string;
  updated_at: string;
};

export class AdminEntity {
  static fromRaw(admin: AdminRaw): Admin {
    return {
      id: admin.id,
      firstname: admin.firstname,
      lastname: admin.lastname,
      email: admin.email,
      verified: admin.verified,
      clientId: admin.client_id,
      createdAt: admin.created_at,
      updatedAt: admin.updated_at,
    };
  }

  static toRaw(admin: Admin): AdminRaw {
    return {
      id: admin.id,
      firstname: admin.firstname,
      lastname: admin.lastname,
      email: admin.email,
      verified: admin.verified,
      client_id: admin.clientId,
      created_at: admin.createdAt,
      updated_at: admin.updatedAt,
    };
  }
}
