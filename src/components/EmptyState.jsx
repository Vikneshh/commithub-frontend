import { Link } from "react-router-dom";

const EmptyState = ({
  icon = "✨",
  title = "Nothing here yet",
  message = "",
  actionLabel,
  actionTo,
  onAction,
}) => {
  return (
    <div className="animate-fade-up flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-base-200 text-4xl">
        {icon}
      </div>
      <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
      {message && (
        <p className="mt-2 max-w-md text-sm text-base-content/60 sm:text-base">
          {message}
        </p>
      )}
      {actionLabel &&
        (actionTo ? (
          <Link to={actionTo} className="btn btn-primary mt-6">
            {actionLabel}
          </Link>
        ) : (
          <button className="btn btn-primary mt-6" onClick={onAction}>
            {actionLabel}
          </button>
        ))}
    </div>
  );
};

export default EmptyState;
