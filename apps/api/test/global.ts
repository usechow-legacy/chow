import knex, { Knex } from 'knex';
import { GenericContainer, StartedTestContainer } from 'testcontainers';

let container: StartedTestContainer;
export let connection: Knex;

beforeAll(async () => {
  container = await new GenericContainer('postgres:14.4-alpine3.16')
    .withExposedPorts(5432)
    .withEnvironment({ POSTGRES_USER: 'test' })
    .withEnvironment({ POSTGRES_PASSWORD: 'test' })
    .withEnvironment({ POSTGRES_DB: 'postgres' })
    .start();

  connection = knex({
    client: 'pg',
    connection: {
      host: 'localhost',
      port: container.getMappedPort(5432),
      user: 'test',
      password: 'test',
      database: 'postgres',
    },
    pool: { min: 0, max: 7 },
    migrations: {
      extension: 'ts',
    },
  });

  await connection.migrate.latest();
  await connection.seed.run();
});

afterAll(async () => {
  await connection.destroy();
  await container.stop();
});
