import {
  PostgreSqlContainer,
  StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import knex from 'knex';

export let container: StartedPostgreSqlContainer;

export default async () => {
  container = await new PostgreSqlContainer().start();
  const database = knex(container.getConnectionUri());

  await database.migrate.latest();
  await database.seed.run();

  await database.destroy();

  process.env['TEST_DATABASE_CONNECTION_URI'] = container.getConnectionUri();
};
