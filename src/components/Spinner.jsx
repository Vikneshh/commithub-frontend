const Spinner = ({ label = "Loading…", className = "" }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-[60vh] flex-col items-center justify-center gap-4 ${className}`}
    >
      <span className="loading loading-spinner loading-lg text-primary" />
      <p className="text-sm text-base-content/60">{label}</p>
    </div>
  );
};

export default Spinner;
