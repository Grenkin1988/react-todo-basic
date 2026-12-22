import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

/**
 * Onion architecture rules. Dependencies point inward:
 *   domain <- application <- infrastructure | presentation <- main
 * Each rule bans every import whose path matches `regex`.
 */
function layer(files, regex, message) {
  return {
    files,
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ regex, message }] }],
    },
  };
}

export default tseslint.config(
  { ignores: ['**/node_modules/', '**/dist/', '**/coverage/'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  { files: ['client/**/*.{ts,tsx}'], ...reactHooks.configs.flat.recommended },

  layer(
    ['*/src/domain/**'],
    '^(?!\\./)',
    'domain may only import from domain.',
  ),
  layer(
    ['server/src/application/**'],
    '^(?!\\./|\\.\\./domain/)',
    'application may only import from application and domain.',
  ),
  layer(
    ['client/src/application/**'],
    '^(?!\\./|\\.\\./domain/|react$)',
    'application may only import from application, domain and react.',
  ),
  layer(
    ['*/src/infrastructure/**'],
    '^\\.\\./(?!domain/|application/)',
    'infrastructure may only import from infrastructure, application, domain and packages.',
  ),
  layer(
    ['*/src/presentation/**'],
    '^\\.\\./(?!domain/|application/)',
    'presentation may only import from presentation, application, domain and packages.',
  ),
);
