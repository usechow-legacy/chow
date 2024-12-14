import knex, { Knex } from 'knex';
import { getPostgresContainer } from './container';
import { TestEnvironment } from 'jest-environment-node';

export let connection: Knex;

class CustomEnvironment extends TestEnvironment {
  constructor(config, context) {
    super(config, context);
  }

  async setup() {
    await super.setup();
    const container = await getPostgresContainer();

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

    // await this.connection.migrate.latest();
    // await this.connection.seed.run();

    console.log('Database connection opened.');
  }

  async teardown() {
    if (connection) {
      connection.destroy();
      console.log('Database connection closed.');
    }
    await super.teardown();
  }
}

module.exports = CustomEnvironment;
