const reactPlugin = require('eslint-plugin-react');

module.exports = [
  {
    ignores: ['node_modules/**', 'build/**'],
  },

  {
    files: ['**/*.js', '**/*.jsx'],

    plugins: {
      react: reactPlugin,
    },

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: 'detect',
      },
    },

    rules: {
      'no-unused-vars': 'warn',
      'react/jsx-uses-vars': 'error',
      'react/react-in-jsx-scope': 'off',
    },
  },
];
