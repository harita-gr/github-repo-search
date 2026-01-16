/**
 * Pagination constants for GitHub API requests
 */
export const PER_PAGE: number = 10;
export const MAX_RESULTS: number = 1000;

/**
 * Colors for different programming languages of the repositories
 *
 * Key: Language name
 * Value: Hex color code
 */
export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

/**
 * Default sort option for the repository list
 */
export const DEFAULT_SORT = "stars" as const;
