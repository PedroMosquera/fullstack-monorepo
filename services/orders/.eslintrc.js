module.exports = {
  root: true,
  extends: ['@shop/eslint-config'],
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  env: {
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js', 'dist'],
};
