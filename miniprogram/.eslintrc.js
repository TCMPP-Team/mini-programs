module.exports = {
  root: true,
  env: {
    es2021: true,
    node: true,
  },
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  extends: ['eslint:recommended', 'prettier'],
  globals: {
    wx: 'readonly',
    App: 'readonly',
    Page: 'readonly',
    Component: 'readonly',
    Behavior: 'readonly',
    getApp: 'readonly',
    getCurrentPages: 'readonly',
    requirePlugin: 'readonly',
    __wxConfig: 'readonly',
    global: 'writable',
    worker: 'readonly',
  },
  ignorePatterns: [
    'node_modules/',
    'miniprogram_npm/',
    '*.wxs',
    'packageAPI/pages/media/media-recorder/three.js',
  ],
  rules: {
    'no-unused-vars': 'warn',
    'no-console': 'warn',
    'no-empty': 'warn',
  },
};
