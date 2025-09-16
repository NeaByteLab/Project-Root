/**
 * List of programming language indicators for project type detection.
 * @description Contains language-specific configuration files and their associated project types with confidence scores.
 */
export default [
  {
    path: 'package.json',
    name: 'JavaScript/TypeScript',
    score: 20
  },
  {
    path: 'go.mod',
    name: 'Go',
    score: 19
  },
  {
    path: 'Cargo.toml',
    name: 'Rust',
    score: 18
  },
  {
    path: 'pom.xml',
    name: 'Java Maven',
    score: 17
  },
  {
    path: 'build.gradle',
    name: 'Java Gradle',
    score: 16
  },
  {
    path: 'composer.json',
    name: 'PHP',
    score: 15
  },
  {
    path: 'Gemfile',
    name: 'Ruby',
    score: 14
  },
  {
    path: 'pyproject.toml',
    name: 'Python',
    score: 13
  },
  {
    path: 'requirements.txt',
    name: 'Python',
    score: 12
  },
  {
    path: 'pubspec.yaml',
    name: 'Dart/Flutter',
    score: 11
  },
  {
    path: 'Package.swift',
    name: 'Swift',
    score: 10
  },
  {
    path: 'mix.exs',
    name: 'Elixir',
    score: 9
  },
  {
    path: 'project.clj',
    name: 'Clojure',
    score: 8
  },
  {
    path: 'stack.yaml',
    name: 'Haskell',
    score: 7
  },
  {
    path: 'Project.toml',
    name: 'Julia',
    score: 6
  }
]
