// Servers can answer with an html error page (Express' default 404/500 body,
// a proxy timeout page). Rendering that raw dumps markup into the UI.
const isHtml = (value) => /^\s*<(?:!doctype|html|pre|body)\b/i.test(value);

const byStatus = {
  400: "That request wasn't valid. Please check the details and try again.",
  401: "Your session has expired. Please log in again.",
  403: "You don't have access to do that.",
  404: "That service isn't available right now. Please try again later.",
  409: "That action conflicts with the current state. Refresh and try again.",
  429: "Too many attempts. Please wait a moment and try again.",
};

export const getErrorMessage = (
  err,
  fallback = "Something went wrong. Please try again.",
) => {
  const status = err?.response?.status;
  const data = err?.response?.data;

  // A message the API deliberately sent is always the best answer.
  if (data?.message && typeof data.message === "string" && data.message.trim()) {
    return data.message;
  }
  if (typeof data === "string" && data.trim() && !isHtml(data)) return data;

  if (err?.code === "ERR_NETWORK") {
    return "Can't reach the server. Check your connection and try again.";
  }
  if (err?.code === "ECONNABORTED") {
    return "That took too long. Please try again.";
  }

  if (status) {
    if (byStatus[status]) return byStatus[status];
    if (status >= 500) {
      return "Our server ran into a problem. Please try again shortly.";
    }
    // Don't leak axios' "Request failed with status code 402" to the user.
    return fallback;
  }

  if (typeof err?.message === "string" && err.message) return err.message;
  if (typeof err === "string" && err.trim()) return err;

  return fallback;
};
