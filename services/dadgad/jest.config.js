const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

/** @type {import('jest').Config} */
const customJestConfig = {
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1', // matches your jsconfig.json
  },
  testEnvironment: 'jest-environment-jsdom',

  // Polyfills that must run BEFORE Next.js code
  setupFiles: ['<rootDir>/jest.polyfills.js'],

  // Matchers and helpers (runs after env is set)
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],

  // Fail the suite when coverage drops below these global floors.
  // Branches sit lower today (~89%); keep a buffer under statements/lines.
  coverageThreshold: {
    global: {
      statements: 50,
      lines: 50,
      functions: 50,
      branches: 50,
    },
  },
};

module.exports = createJestConfig(customJestConfig);
