import { FaGithub, FaHeart } from "react-icons/fa6";

import "./Footer.css";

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

        {/* FIXME: Add Github Link */}
        <a
          href="https://github.com"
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
