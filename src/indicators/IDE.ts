/**
 * List of IDE and development tool indicators for project type detection.
 * @description Contains IDE configuration files and development tools with their associated project types and confidence scores.
 */
export default [
  {
    path: '.vscode/',
    name: 'VSCode',
    score: 5
  },
  {
    path: '*.code-workspace',
    name: 'VSCode',
    score: 4
  },
  {
    path: '.eslintrc',
    name: 'JavaScript',
    score: 3
  },
  {
    path: 'webpack.config.js',
    name: 'JavaScript',
    score: 3
  },
  {
    path: 'vite.config.js',
    name: 'JavaScript',
    score: 3
  },
  {
    path: 'rollup.config.js',
    name: 'JavaScript',
    score: 3
  },
  {
    path: 'babel.config.js',
    name: 'JavaScript',
    score: 3
  },
  {
    path: 'jest.config.js',
    name: 'JavaScript',
    score: 3
  }
]
