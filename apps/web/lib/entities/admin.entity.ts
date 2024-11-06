export type AdminRaw = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
  created_at: string;
  updated_at: string;
};

export type Admin = {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export class AdminEntity {
  readonly id: number;
  readonly firstname: string;
  readonly lastname: string;
  readonly email: string;
  readonly verified: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: Admin) {
    this.id = data.id;
    this.firstname = data.firstname;
    this.lastname = data.lastname;
    this.email = data.email;
    this.verified = data.verified;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
  }

  static fromJson(data: AdminRaw): Admin {
    return {
      id: data.id,
      firstname: data.firstname,
      lastname: data.lastname,
      email: data.email,
      verified: data.verified,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  static toJson(data: Admin): AdminRaw {
    return {
      id: data.id,
      firstname: data.firstname,
      lastname: data.lastname,
      email: data.email,
      verified: data.verified,
      created_at: data.createdAt.toISOString(),
      updated_at: data.updatedAt.toISOString(),
    };
  }
}
