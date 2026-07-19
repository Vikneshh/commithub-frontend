import { Link, useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="animate-fade-up flex max-w-md flex-col items-center text-center">
        <div className="relative mb-6">
          <span className="bg-linear-to-br from-primary to-secondary bg-clip-text text-8xl font-extrabold text-transparent sm:text-9xl">
            404
          </span>
        </div>

        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-base-200 text-3xl">
          🧭
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Page not found</h1>
        <p className="mt-3 text-sm text-base-content/60 sm:text-base">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <button className="btn btn-ghost" onClick={() => navigate(-1)}>
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
