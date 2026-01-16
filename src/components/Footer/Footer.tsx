import { FaGithub, FaHeart } from "react-icons/fa6";

import "./Footer.css";

/**
 * Footer component for displaying copyright and GitHub link
 *
 * @returns Footer component with copyright and GitHub link
 */

const Footer = () => {
  return (
    <footer>
      <p className="copyright">
        Copyright © {new Date().getFullYear()} Harita Ravindranath
      </p>

      <div>
        <p>
          Built with <FaHeart className="heart" /> using GitHub API
        </p>

        <a
          href="https://github.com/harita-gr/github-repo-search"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          <FaGithub />
          View on GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;
