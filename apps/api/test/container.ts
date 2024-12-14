import { GenericContainer, StartedTestContainer } from 'testcontainers';

let container: StartedTestContainer;

export async function getPostgresContainer(): Promise<StartedTestContainer> {
  if (!container) {
    container = await new GenericContainer('postgres:14.4-alpine3.16')
      .withExposedPorts(5432)
      .withEnvironment({ POSTGRES_USER: 'test' })
      .withEnvironment({ POSTGRES_PASSWORD: 'test' })
      .withEnvironment({ POSTGRES_DB: 'postgres' })
      .start();
  }

  return container;
}
