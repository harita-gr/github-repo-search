import { FaStar, FaCodeBranch, FaClock } from "react-icons/fa";

import "./RepoItem.css";

import type { GitHubRepo } from "../../types/github";

type RepoItemProps = {
  repo: GitHubRepo;
};

const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

const RepoItem = ({ repo }: RepoItemProps) => {
  const langColor: string = languageColors[repo.language ?? ""] ?? "#9ca3af";

  // Helper to format ISO date strings
  const formatDate = (isoDate: string): string => {
    return new Date(isoDate).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <li className="repo-card">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="repo-link"
      >
        {/* Header */}
        <div className="repo-header">
          <img
            className="repo-avatar"
            src={repo.owner.avatar_url}
            alt={repo.owner.login}
          />
          <h3 className="repo-title">{repo.full_name}</h3>
        </div>

        {/* Description */}
        {repo.description && (
          <p className="repo-description">{repo.description}</p>
        )}

        {/* Meta */}
        <div className="repo-meta">
          <span className="meta-item star">
            <FaStar />
            {repo.stargazers_count.toLocaleString()}
          </span>

          {repo.language && (
            <span className="meta-item language">
              <span
                className="language-dot"
                style={{ backgroundColor: langColor }}
              />
              {repo.language}
            </span>
          )}

          <span className="meta-item fork">
            <FaCodeBranch />
            {repo.forks_count.toLocaleString()}
          </span>

          <span className="meta-item time">
            <FaClock />
            Updated on {formatDate(repo.updated_at)}
          </span>
        </div>
      </a>
    </li>
  );
};

export default RepoItem;
