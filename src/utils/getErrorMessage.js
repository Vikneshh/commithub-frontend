export const getErrorMessage = (
  err,
  fallback = "Something went wrong. Please try again.",
) => {
  const data = err?.response?.data;

  if (typeof data === "string" && data.trim()) return data;
  if (data?.message && typeof data.message === "string") return data.message;
  if (typeof err?.message === "string" && err.message) return err.message;
  if (typeof err === "string" && err.trim()) return err;

  return fallback;
};
