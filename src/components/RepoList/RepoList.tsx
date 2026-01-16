import "./RepoList.css";

import type { GitHubRepo } from "../../types/github";

import RepoItem from "../RepoItem/RepoItem";

/**
 * Displays a list of GitHub repositories with loading and empty states.
 *
 *  @param results - Array of GitHub repositories to display
 *  @param loading - Whether the data is currently loading
 *  @param hasSearched - Whether the user has performed a search
 */

type RepoListProps = {
  results: GitHubRepo[];
  loading: boolean;
  hasSearched: boolean;
};

const RepoList = ({ results, loading, hasSearched }: RepoListProps) => {
  // Render loading skeletons
  if (loading) {
    return (
      <ul className="repo-list">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i} className="repo-skeleton" />
        ))}
      </ul>
    );
  }

  // Render empty state
  if (hasSearched && results.length === 0) {
    return <p className="empty">No repositories found.</p>;
  }

  // Render repository list
  return (
    <ul className="repo-list">
      {results.map((repo) => (
        <RepoItem key={repo.id} repo={repo} />
      ))}
    </ul>
  );
};

export default RepoList;
