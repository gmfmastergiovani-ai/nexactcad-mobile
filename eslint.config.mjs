import eslint from '@eslint/js';
import expoConfig from 'eslint-config-expo/flat.js';
import { config as tseslintConfig, configs as tseslintConfigs } from 'typescript-eslint';

export default tseslintConfig(
  { ignores: ['dist/**', '.expo/**', '.test-dist/**', 'coverage/**', 'node_modules/**'] },
  eslint.configs.recommended,
  ...expoConfig,
  ...tseslintConfigs.recommended,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
);
