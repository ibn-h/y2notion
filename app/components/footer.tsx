function Footer() {
  return (
    <footer className="border-t border-app bg-surface">
      <p className="px-6 py-3 text-center text-xs text-muted border-b border-app">
        Y2Notion is an independent tool and is not affiliated with YouTube,
        Google, or Notion Labs, Inc.
      </p>

      {/* Footer content */}
      <div className="px-6 py-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-small text-muted">
          &copy; {new Date().getFullYear()} Y2Notion. All rights reserved.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-small">
          <a
            href="/terms"
            className="text-muted hover:text-accent transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="/privacy"
            className="text-muted hover:text-accent transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/contact"
            className="text-muted hover:text-accent transition-colors"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
