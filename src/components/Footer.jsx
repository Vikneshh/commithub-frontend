import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-base-300 bg-base-200">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight"
        >
          <span className="text-lg">🧑‍💻</span>
          <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            DevTinder
          </span>
        </Link>

        <p className="text-center text-sm text-base-content/60">
          Where developers connect, one swipe at a time.
        </p>

        <nav className="flex items-center gap-4 text-sm">
          <a className="link link-hover text-base-content/70">Privacy</a>
          <a className="link link-hover text-base-content/70">Terms</a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            className="link link-hover text-base-content/70"
          >
            GitHub
          </a>
        </nav>
      </div>
      <div className="border-t border-base-300/60 py-3">
        <p className="text-center text-xs text-base-content/50">
          © {year} DevTinder. Built for developers.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
