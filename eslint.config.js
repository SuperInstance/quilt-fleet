// typescript-eslint does not support TypeScript 7 yet, so Babel reads the syntax and
// `npm run typecheck` does what needs types. Swap the parser when it catches up.
const js = require('@eslint/js');
const globals = require('globals');
const parser = require('@babel/eslint-parser');

module.exports = [
  js.configs.recommended,
  {
    files: ['src/**/*.ts', 'test/**/*.ts'],
    languageOptions: {
      parser,
      parserOptions: { requireConfigFile: false, babelOptions: { presets: ['@babel/preset-typescript'] } },
      globals: globals.node,
    },
    rules: {
      // The compiler knows better: these do not understand types.
      'no-undef': 'off',
      'no-unused-vars': 'off',
      'no-redeclare': 'off',
      'no-dupe-class-members': 'off',
    },
  },
];
