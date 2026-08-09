import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-base-300 bg-base-200">
      {/* the links need a good 700px before they sit next to the logo and the
          tagline, so stay stacked until md rather than trying it at sm */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-base font-bold tracking-tight"
        >
          <span className="text-lg">🧑‍💻</span>
          <span className="font-display bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            CommitHub
          </span>
        </Link>

        <p className="text-center text-sm text-base-content/60">
          Where developers connect, one click at a time.
        </p>

        {/* without the wrap these four sit on one line forever and shove the
            whole footer off the side of the screen on a phone */}
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          <Link className="link link-hover text-base-content/70" to={"/privacy-policy"}>Privacy Policy</Link>
          <Link className="link link-hover text-base-content/70" to={"/terms-and-conditions"}>Terms And Conditions</Link>
          <Link className="link link-hover text-base-content/70" to={"/refund-policy"}>Refund Policy</Link>
          <a
            href="https://github.com/Vikneshh"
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
          © {year} CommitHub. Built for developers.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
