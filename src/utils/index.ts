import path from 'node:path'
import fg from 'fast-glob'
import * as indicators from '@indicators/index'
import type { Indicator } from '@interfaces/index'

/**
 * All project type indicators combined into a single array.
 * @description Aggregates all available indicators from different categories for comprehensive project type detection.
 */
export const allIndicators: Array<Indicator> = [
  ...indicators.listRepository,
  ...indicators.listLanguage,
  ...indicators.listPackage,
  ...indicators.listBuilder,
  ...indicators.listConfig,
  ...indicators.listIDE,
  ...indicators.listConfig
]

/**
 * Calculates the total confidence score for matched indicators.
 * @description Sums up the individual scores of all matched indicators to determine the overall confidence level for a project root candidate.
 * @param matches - Array of file paths that matched indicator patterns
 * @returns The total calculated score from all matched indicators
 */
export function calculateScore(matches: string[]): number {
  let totalScore: number = 0
  for (const match of matches) {
    const indicator: Indicator | undefined = allIndicators.find(
      (ind: Indicator) => match.endsWith(ind.path) || match.includes(ind.path)
    )
    if (indicator) {
      totalScore += indicator.score
    }
  }
  return totalScore
}

/**
 * Checks if a directory is a valid project root.
 * @description Analyzes the directory for project indicators and calculates a confidence score based on found files and patterns.
 * @param currentDir - The directory path to analyze for project indicators
 * @returns The calculated confidence score for the directory as a project root
 */
export function checkProjectRoot(currentDir: string): number {
  try {
    const patterns: string[] = allIndicators.map((indicator: Indicator) => indicator.path)
    const matches: string[] = fg.sync(patterns, {
      cwd: currentDir,
      onlyFiles: false,
      onlyDirectories: false,
      ignore: indicators.listBlacklist
    })
    return calculateScore(matches)
  } catch {
    return 0
  }
}

/**
 * Checks if the given path is inside a blacklisted directory.
 * @description Determines whether the provided path contains any blacklisted directory patterns that should be excluded from project root detection.
 * @param currentPath - The file system path to check for blacklisted patterns
 * @returns True if the path contains blacklisted patterns, false otherwise
 */
export function isInsideBlacklist(currentPath: string): boolean {
  const normalizedPath: string = currentPath.replace(/\\/g, '/')
  const parts: string[] = normalizedPath.split('/')
  for (const part of parts) {
    if (
      indicators.listBlacklist.some((pattern: string) => {
        const cleanPattern: string = pattern.replace('/**', '')
        return part === cleanPattern
      })
    ) {
      return true
    }
  }
  return false
}

/**
 * Checks if the given path is relative.
 * @description Determines whether the provided path is relative (starts with ./, ../, or no leading slash).
 * @param path - The file system path to check
 * @returns True if the path is relative, false otherwise
 */
export function isPathRelative(path: string): boolean {
  const normalizedPath: string = path.replace(/\\/g, '/')
  const driveLetterRegex: RegExp = /^[A-Za-z]:/
  return (
    normalizedPath.startsWith('./') ||
    normalizedPath.startsWith('../') ||
    (!normalizedPath.startsWith('/') && !driveLetterRegex.exec(normalizedPath))
  )
}

/**
 * Validates and normalizes the input path for project root detection.
 * @description Validates the input path, converts relative paths to absolute, and checks for blacklisted directories.
 * @param startPath - The file system path to validate and normalize
 * @returns The normalized absolute path, or null if the path is invalid or blacklisted
 */
export function validateAndNormalizePath(startPath: string): string | null {
  if (typeof startPath !== 'string' || !startPath || startPath.trim().length === 0) {
    return null
  }
  let absolutePath: string = startPath
  if (isPathRelative(startPath)) {
    try {
      absolutePath = path.resolve(startPath)
    } catch {
      return null
    }
  }
  if (isInsideBlacklist(absolutePath)) {
    return null
  }
  return absolutePath
}
