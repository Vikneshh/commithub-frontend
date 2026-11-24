export const BASE_URL = location.hostname==="localhost"?"http://localhost:7777":"/api";

// pages a logged out visitor can sit on. the auth gate in Body and the 401 interceptor
// both read this, if they disagree you get bounced to /login from the homepage.
// the policies are here too, razorpay wants them reachable without an account
export const PUBLIC_PATHS = [
  "/",
  "/login",
  "/signup",
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-policy",
];
