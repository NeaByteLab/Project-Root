import fs from 'node:fs'
import path from 'node:path'
import fg from 'fast-glob'
import type { BestMatch, Indicator, ProjectDiscovery } from '@interfaces/index'
import {
  allIndicators,
  calculateScore,
  checkProjectRoot,
  isInsideBlacklist,
  isPathRelative,
  validateAndNormalizePath
} from '@utils/index'
import * as indicators from '@indicators/index'

/**
 * Finds the project root directory by analyzing file patterns and indicators.
 * @description Searches upward from the given start path to identify the most likely project root based on configuration files, build systems, and other project indicators.
 * @param startPath - The file system path to begin the search from
 * @returns The absolute path of the project root, or null if no valid project root is found
 */
export function findProjectRoot(startPath: string): string | null {
  const absolutePath: string | null = validateAndNormalizePath(startPath)
  if (absolutePath === null) {
    return null
  }
  const normalizedPath: string = absolutePath.replace(/\\/g, '/')
  const pathParts: string[] = normalizedPath.split('/').filter((part: string) => part.length)
  let bestMatch: BestMatch = { path: '', score: 0 }
  for (let i: number = pathParts.length; i > 0; i--) {
    const isWindowsPath: boolean = /^[A-Za-z]:/.test(normalizedPath)
    const currentDir: string = isWindowsPath
      ? `${pathParts.slice(0, i).join('/')}`
      : `/${pathParts.slice(0, i).join('/')}`

    if (isInsideBlacklist(currentDir)) {
      continue
    }
    const score: number = checkProjectRoot(currentDir)
    if (score > bestMatch.score) {
      bestMatch = { path: currentDir, score }
    }
    if (score >= 15) {
      return currentDir
    }
  }
  return bestMatch.score >= 15 ? bestMatch.path : null
}

/**
 * Scans a directory tree deeply to find all potential project roots.
 * @description Recursively explores the directory structure to discover all valid project roots using the existing findProjectRoot function.
 * @param startPath - The root directory to begin the deep scan from
 * @param maxDepth - Maximum depth to scan (default: 10, set to -1 for unlimited)
 * @param includeSubdirectories - Whether to include subdirectories of found projects (default: false)
 * @returns Array of discovered projects with their metadata
 */
export function findProjectDeep(
  startPath: string,
  maxDepth: number = 10,
  includeSubdirectories: boolean = false
): ProjectDiscovery[] {
  if (typeof startPath !== 'string' || !startPath || startPath.trim().length === 0) {
    return []
  }
  let absolutePath: string = startPath
  if (isPathRelative(startPath)) {
    try {
      absolutePath = path.resolve(startPath)
    } catch {
      return []
    }
  }
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isDirectory()) {
    return []
  }
  const discoveredProjects: ProjectDiscovery[] = []
  const visitedPaths: Set<string> = new Set()

  /**
   * Adds a discovered project to the results collection.
   * @description Analyzes a directory for project indicators and adds it to the discovered projects list if valid.
   * @param currentPath - Current directory being scanned
   * @param currentDepth - Current depth level
   * @param relativePath - Relative path from start directory
   */
  function addDiscoveredProject(
    currentPath: string,
    currentDepth: number,
    relativePath: string
  ): void {
    const patterns: string[] = allIndicators.map((indicator: Indicator) => indicator.path)
    const matches: string[] = fg.sync(patterns, {
      cwd: currentPath,
      onlyFiles: false,
      onlyDirectories: false,
      ignore: indicators.listBlacklist
    })
    const score: number = calculateScore(matches)
    const project: ProjectDiscovery = {
      path: currentPath,
      score,
      depth: currentDepth,
      relativePath: relativePath || '.'
    }
    const existingProject: ProjectDiscovery | undefined = discoveredProjects.find(
      (p: ProjectDiscovery) => p.path === currentPath
    )
    if (!existingProject) {
      discoveredProjects.push(project)
    }
  }

  /**
   * Scans subdirectories for project indicators.
   * @description Recursively explores subdirectories to find additional project roots within the current directory.
   * @param currentPath - Current directory being scanned
   * @param currentDepth - Current depth level
   * @param relativePath - Relative path from start directory
   */
  function scanSubdirectories(
    currentPath: string,
    currentDepth: number,
    relativePath: string
  ): void {
    const entries: fs.Dirent[] = fs.readdirSync(currentPath, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const subPath: string = path.join(currentPath, entry.name)
        const subRelativePath: string = relativePath
          ? path.join(relativePath, entry.name)
          : entry.name
        if (!isInsideBlacklist(subPath)) {
          scanDirectory(subPath, currentDepth + 1, subRelativePath)
        }
      }
    }
  }

  /**
   * Scans a directory for project indicators.
   * @description Analyzes a directory for project indicators and recursively scans subdirectories if within depth limits.
   * @param currentPath - Current directory being scanned
   * @param currentDepth - Current depth level
   * @param relativePath - Relative path from start directory
   */
  function scanDirectory(currentPath: string, currentDepth: number, relativePath: string): void {
    if ((maxDepth !== -1 && currentDepth > maxDepth) || visitedPaths.has(currentPath)) {
      return
    }
    visitedPaths.add(currentPath)
    if (isInsideBlacklist(currentPath)) {
      return
    }
    try {
      const projectRoot: string | null = findProjectRoot(currentPath)
      if (projectRoot !== null && projectRoot === currentPath) {
        addDiscoveredProject(currentPath, currentDepth, relativePath)
        if (!includeSubdirectories) {
          return
        }
      }
      scanSubdirectories(currentPath, currentDepth, relativePath)
    } catch {
      return
    }
  }
  scanDirectory(absolutePath, 0, '.')
  return discoveredProjects.sort((a: ProjectDiscovery, b: ProjectDiscovery) => {
    if (b.score !== a.score) {
      return b.score - a.score
    }
    return a.depth - b.depth
  })
}

/**
 * Export types
 * @description Provides centralized access to all type definitions used throughout the library
 * @see {@link @interfaces/index}
 */
export type { BestMatch, Indicator, ProjectDiscovery }
