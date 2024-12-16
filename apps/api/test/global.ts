import knex, { Knex } from 'knex';

export let connection: Knex;

beforeAll(async () => {
  connection = knex(process.env.TEST_DATABASE_CONNECTION_URI);
});

afterAll(async () => {
  await connection.destroy();
});
