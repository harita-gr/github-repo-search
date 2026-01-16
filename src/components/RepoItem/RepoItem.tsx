import { FaStar, FaCodeBranch, FaClock } from "react-icons/fa";

import "./RepoItem.css";

import type { GitHubRepo } from "../../types/github";
import { LANGUAGE_COLORS } from "../../utils/constants";

/**
 * Displays a single GitHub repository with metadata:
 * - Avatar
 * - Name
 * - Description
 * - Stars, Forks, Language, Last updated
 *
 * @param repo - The GitHub repository object to display
 */

type RepoItemProps = {
  repo: GitHubRepo;
};

const RepoItem = ({ repo }: RepoItemProps) => {
  const langColor: string = LANGUAGE_COLORS[repo.language ?? ""] ?? "#9ca3af";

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
