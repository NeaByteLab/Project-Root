/**
 * List of build system indicators for project type detection.
 * @description Contains build system files and their associated project types with confidence scores.
 */
export default [
  {
    path: 'CMakeLists.txt',
    name: 'C/C++',
    score: 8
  },
  {
    path: 'Makefile',
    name: 'C/C++',
    score: 7
  },
  {
    path: 'build.zig',
    name: 'Zig',
    score: 6
  },
  {
    path: 'dub.json',
    name: 'D',
    score: 5
  },
  {
    path: 'v.mod',
    name: 'V',
    score: 4
  },
  {
    path: 'build.sbt',
    name: 'Scala',
    score: 3
  },
  {
    path: 'dune-project',
    name: 'OCaml',
    score: 2
  },
  {
    path: 'rebar.config',
    name: 'Erlang',
    score: 1
  },
  {
    path: 'erlang.mk',
    name: 'Erlang',
    score: 1
  },
  {
    path: 'configure.ac',
    name: 'C/C++',
    score: 1
  }
]
