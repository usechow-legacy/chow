import type { Config } from 'jest';

const config: Config = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: './',
  modulePaths: ['<rootDir>'],
  testRegex: '.spec.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: ['**/*.(t|j)s'],
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/test/',
    '/dist/',
    '/coverage/',
    '/src/config/',
    '/migrations/',
    '/migrations_projects/',
    '/seeds/',
    '/jest.config.ts',
    '/knexfile.ts',
    '/configuration.ts',
  ],
  coverageDirectory: './coverage',
  globalSetup: './test/setup.ts',
  globalTeardown: './test/teardown.ts',
  setupFilesAfterEnv: ['./test/global.ts'],
  testTimeout: 10000,
};

export default config;
