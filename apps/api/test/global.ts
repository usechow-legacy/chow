import knex, { Knex } from 'knex';
import {
  PostgreSqlContainer,
  StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';

let container: StartedPostgreSqlContainer;
export let connection: Knex;

beforeAll(async () => {
  container = await new PostgreSqlContainer().withReuse().start();
  connection = knex(container.getConnectionUri());

  await connection.migrate.latest();
  await connection.seed.run();
});

afterAll(async () => {
  await connection.destroy();
  await container.stop();
});
