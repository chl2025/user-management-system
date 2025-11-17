module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests', '<rootDir>/apps', '<rootDir>/packages'],
  testMatch: [
    '**/__tests__/**/*.+(ts|tsx|js)',
    '**/*.(test|spec).+(ts|tsx|js)',
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  collectCoverageFrom: [
    'apps/*/src/**/*.{ts,tsx}',
    'packages/*/src/**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/coverage/**',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  moduleNameMapping: {
    '^@user-auth/shared-types(.*)$': '<rootDir>/packages/shared-types/src$1',
    '^@user-auth/database(.*)$': '<rootDir>/packages/database/src$1',
    '^@user-auth/backend/(.*)$': '<rootDir>/apps/backend/src/$1',
    '^@user-auth/frontend/(.*)$': '<rootDir>/apps/frontend/src/$1',
  },
  testTimeout: 10000,
};