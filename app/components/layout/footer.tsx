import Link from "next/link";
import { FiGithub, FiMail } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="border-t border-app bg-surface">
      <p className="px-6 py-3 pt-8 text-center text-xs text-muted border-b border-app">
        Y2Notion is an independent tool and is not affiliated with YouTube,
        Google, or Notion Labs, Inc.
      </p>

      <div className="px-6 py-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-small text-muted">
          &copy; {new Date().getFullYear()} Y2Notion. All rights reserved.
        </p>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-small"
          aria-label="Legal"
        >
          <Link
            href="/terms"
            className="text-muted hover:text-accent transition-colors"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="text-muted hover:text-accent transition-colors"
          >
            Privacy Policy
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ibn-h"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-accent transition-colors"
          >
            <FiGithub size={18} />
          </a>
          <a
            href="https://x.com/IbnH360123"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="text-muted hover:text-accent transition-colors"
          >
            <FaXTwitter size={18} />
          </a>
          <a
            href="mailto:y2notion-support@gmail.com"
            aria-label="Email"
            className="text-muted hover:text-accent transition-colors"
          >
            <FiMail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
