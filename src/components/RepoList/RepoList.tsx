import type { GitHubRepo } from "../../types/github";
import RepoItem from "../RepoItem/RepoItem";
import "./RepoList.css";

type RepoListProps = {
  results: GitHubRepo[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
};

const RepoList = ({ results, loading, error, hasSearched }: RepoListProps) => {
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

  // Render error message
  if (error) {
    return <p className="error">{error}</p>;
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
