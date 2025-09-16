/**
 * List of version control system indicators for project type detection.
 * @description Contains version control system directories and configuration files with their associated project types and confidence scores.
 */
export default [
  {
    path: '.git/',
    name: 'Git',
    score: 25
  },
  {
    path: '.hg/',
    name: 'Mercurial',
    score: 24
  },
  {
    path: '.svn/',
    name: 'Subversion',
    score: 23
  },
  {
    path: '.bzr/',
    name: 'Bazaar',
    score: 22
  },
  {
    path: '.fossil',
    name: 'Fossil',
    score: 21
  },
  {
    path: '.p4config',
    name: 'Perforce',
    score: 20
  },
  {
    path: '_darcs/',
    name: 'Darcs',
    score: 19
  },
  {
    path: '_MTN/',
    name: 'Monotone',
    score: 18
  },
  {
    path: '.jj/',
    name: 'Jujutsu',
    score: 17
  },
  {
    path: '.pijul/',
    name: 'Pijul',
    score: 16
  },
  {
    path: '.plastic/',
    name: 'Plastic SCM',
    score: 15
  },
  {
    path: '.github/',
    name: 'GitHub',
    score: 14
  },
  {
    path: '.gitlab-ci.yml',
    name: 'GitLab CI',
    score: 13
  },
  {
    path: 'bitbucket-pipelines.yml',
    name: 'Bitbucket',
    score: 12
  },
  {
    path: 'azure-pipelines.yml',
    name: 'Azure DevOps',
    score: 11
  }
]
