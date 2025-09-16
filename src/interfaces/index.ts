/**
 * Interface for storing the best matching project root information.
 * @description Contains the path and score of the best matching project root found during search.
 */
export interface BestMatch {
  /** The file system path of the project root */
  path: string
  /** The calculated score indicating confidence level */
  score: number
}

/**
 * Interface for project type indicators.
 * @description Defines the structure for indicators that help identify project types and calculate confidence scores.
 */
export interface Indicator extends BestMatch {
  /** The human-readable name of the project type or technology */
  name: string
}

/**
 * Interface for project discovery results.
 * @description Contains information about discovered projects including path, score, and depth.
 */
export interface ProjectDiscovery {
  /** The absolute path of the discovered project */
  path: string
  /** The calculated confidence score */
  score: number
  /** The depth level where the project was found */
  depth: number
  /** The relative path from the start directory */
  relativePath: string
}
