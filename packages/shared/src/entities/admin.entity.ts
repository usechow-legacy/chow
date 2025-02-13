export type Admin = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminRaw = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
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
      created_at: admin.createdAt,
      updated_at: admin.updatedAt,
    };
  }
}
