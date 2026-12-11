module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: ['plugin:vue/essential', '@vue/standard', 'prettier'],
  rules: {
    rules: {
      'prettier/prettier': 'error',
      'array-bracket-newline': 'off',
    },
    'no-console': process.env.NODE_ENV === 'production' ? 'off' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'off' : 'off',
    'new-cap': 0,
    quotes: ['error', 'single'],
    semi: [2, 'never'],
    'no-useless-call': 'off',
    indent: 'off',
    'array-bracket-newline': 'off',
    'standard/computed-property-even-spacing': 'off',
  },
  parserOptions: {
    parser: 'babel-eslint',
  },
}
