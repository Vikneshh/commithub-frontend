const ErrorPage = ({
  title = "Something went wrong",
  message = "We couldn't load this right now. Please try again in a moment.",
  onRetry,
}) => {
  return (
    <div
      role="alert"
      className="animate-fade-up flex min-h-[60vh] flex-col items-center justify-center px-6 text-center"
    >
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-error/10 text-4xl">
        ⚠️
      </div>
      <h1 className="text-xl font-semibold sm:text-2xl">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-base-content/60 sm:text-base">
        {message}
      </p>
      {onRetry && (
        <button className="btn btn-primary mt-6" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorPage;
