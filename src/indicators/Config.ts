/**
 * List of configuration file indicators for project type detection.
 * @description Contains configuration files and their associated project types with confidence scores.
 */
export default [
  {
    path: 'tsconfig.json',
    name: 'TypeScript',
    score: 6
  },
  {
    path: '*.csproj',
    name: 'C#/.NET',
    score: 5
  },
  {
    path: '*.sln',
    name: 'C#/.NET',
    score: 4
  },
  {
    path: '*.xcodeproj',
    name: 'Swift',
    score: 3
  },
  {
    path: 'build.gradle.kts',
    name: 'Kotlin',
    score: 2
  },
  {
    path: 'gradle.properties',
    name: 'Kotlin',
    score: 1
  },
  {
    path: 'project/build.properties',
    name: 'Scala',
    score: 1
  },
  {
    path: 'package.yaml',
    name: 'Haskell',
    score: 1
  },
  {
    path: '*.cabal',
    name: 'Haskell',
    score: 1
  },
  {
    path: '*.fsproj',
    name: 'F#',
    score: 1
  },
  {
    path: 'paket.dependencies',
    name: 'F#',
    score: 1
  },
  {
    path: '*.nimble',
    name: 'Nim',
    score: 1
  },
  {
    path: 'nim.cfg',
    name: 'Nim',
    score: 1
  },
  {
    path: 'shard.yml',
    name: 'Crystal',
    score: 1
  },
  {
    path: 'build.zig.zon',
    name: 'Zig',
    score: 1
  },
  {
    path: 'dub.sdl',
    name: 'D',
    score: 1
  },
  {
    path: 'vpkg.json',
    name: 'V',
    score: 1
  },
  {
    path: 'rockspec',
    name: 'Lua',
    score: 1
  },
  {
    path: 'Makefile.PL',
    name: 'Perl',
    score: 1
  },
  {
    path: 'Build.PL',
    name: 'Perl',
    score: 1
  },
  {
    path: 'cpanfile',
    name: 'Perl',
    score: 1
  },
  {
    path: 'DESCRIPTION',
    name: 'R',
    score: 1
  },
  {
    path: 'NAMESPACE',
    name: 'R',
    score: 1
  },
  {
    path: '*.Rproj',
    name: 'R',
    score: 1
  },
  {
    path: 'opam',
    name: 'OCaml',
    score: 1
  },
  {
    path: '_oasis',
    name: 'OCaml',
    score: 1
  },
  {
    path: '*.gpr',
    name: 'Ada',
    score: 1
  },
  {
    path: 'setup.py',
    name: 'Python',
    score: 1
  },
  {
    path: 'Pipfile',
    name: 'Python',
    score: 1
  },
  {
    path: 'packages.config',
    name: 'C#/.NET',
    score: 1
  }
]
