export type Plan = {
  id: number;
  name: string;
  stripeId: string;
  requests: number;
  storage: number;
  seats: number;
  roles: number;
  transactionalEmails: number;
  active: boolean;
  overages: boolean;
};

export type PlanRaw = {
  id: number;
  name: string;
  stripe_id: string;
  requests: number;
  storage: number;
  seats: number;
  roles: number;
  transactional_emails: number;
  active: boolean;
  overages: boolean;
};

export default class PlanEntity {
  readonly id: number;
  readonly name: string;
  readonly stripeId: string;
  readonly requests: number;
  readonly storage: number;
  readonly seats: number;
  readonly roles: number;
  readonly transactionalEmails: number;
  readonly active: boolean;
  readonly overages: boolean;

  constructor(entity: PlanEntity) {
    this.id = entity.id;
    this.name = entity.name;
    this.stripeId = entity.stripeId;
    this.requests = entity.requests;
    this.storage = entity.storage;
    this.seats = entity.seats;
    this.roles = entity.roles;
    this.transactionalEmails = entity.transactionalEmails;
    this.active = entity.active;
    this.overages = entity.overages;
  }

  static fromJson(entity: PlanRaw): Plan {
    return {
      id: entity.id,
      name: entity.name,
      stripeId: entity.stripe_id,
      requests: entity.requests,
      storage: entity.storage,
      seats: entity.seats,
      roles: entity.roles,
      transactionalEmails: entity.transactional_emails,
      active: entity.active,
      overages: entity.overages,
    };
  }

  static toJson(entity: Plan): PlanRaw {
    return {
      id: entity.id,
      name: entity.name,
      stripe_id: entity.stripeId,
      requests: entity.requests,
      storage: entity.storage,
      seats: entity.seats,
      roles: entity.roles,
      transactional_emails: entity.transactionalEmails,
      active: entity.active,
      overages: entity.overages,
    };
  }
}
