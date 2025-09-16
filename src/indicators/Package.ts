/**
 * List of package manager lock file indicators for project type detection.
 * @description Contains package manager lock files and their associated project types with confidence scores.
 */
export default [
  {
    path: 'yarn.lock',
    name: 'JavaScript/TypeScript',
    score: 60
  },
  {
    path: 'pnpm-lock.yaml',
    name: 'JavaScript/TypeScript',
    score: 55
  },
  {
    path: 'go.sum',
    name: 'Go',
    score: 50
  },
  {
    path: 'Cargo.lock',
    name: 'Rust',
    score: 45
  },
  {
    path: 'composer.lock',
    name: 'PHP',
    score: 40
  },
  {
    path: 'Gemfile.lock',
    name: 'Ruby',
    score: 35
  },
  {
    path: 'pubspec.lock',
    name: 'Dart/Flutter',
    score: 30
  },
  {
    path: 'mix.lock',
    name: 'Elixir',
    score: 25
  },
  {
    path: 'deps.edn',
    name: 'Clojure',
    score: 20
  },
  {
    path: 'Manifest.toml',
    name: 'Julia',
    score: 15
  },
  {
    path: 'shard.lock',
    name: 'Crystal',
    score: 10
  },
  {
    path: 'luarocks.lock',
    name: 'Lua',
    score: 5
  }
]
