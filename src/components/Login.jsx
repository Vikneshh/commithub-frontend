import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";
import { getErrorMessage } from "../utils/getErrorMessage";

const Login = () => {
  const { pathname } = useLocation();
  // the url decides which form, so "Get started" can link straight to /signup and
  // the back button flips between the two
  const isLoginForm = pathname !== "/signup";
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLoginForm) {
        const res = await axios.post(
          `${BASE_URL}/login`,
          { email, password },
          { withCredentials: true },
        );
        dispatch(addUser(res.data));
        navigate("/");
      } else {
        const res = await axios.post(
          `${BASE_URL}/signup`,
          { firstName, lastName, email, gender, password },
          { withCredentials: true },
        );
        dispatch(addUser(res.data.data));
        navigate("/profile");
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setError("");
    navigate(isLoginForm ? "/signup" : "/login");
  };

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] items-center justify-center px-4 py-10">
      <div className="animate-scale-in card w-full max-w-md border border-base-300 bg-base-100 shadow-xl">
        <div className="card-body gap-1 p-6 sm:p-8">
          <div className="mb-4 text-center">
            <h1 className="text-2xl font-bold tracking-tight">
              {isLoginForm ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-1 text-sm text-base-content/60">
              {isLoginForm
                ? "Log in to keep matching with developers."
                : "Join CommitHub and find your coding match."}
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {!isLoginForm && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="form-control">
                    <label className="label pb-1" htmlFor="firstName">
                      <span className="label-text font-medium">First name</span>
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      minLength={3}
                      placeholder="Ada"
                      className="input input-bordered w-full"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="form-control">
                    <label className="label pb-1" htmlFor="lastName">
                      <span className="label-text font-medium">Last name</span>
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Lovelace"
                      className="input input-bordered w-full"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-control">
                  <label className="label pb-1" htmlFor="gender">
                    <span className="label-text font-medium">Gender</span>
                  </label>
                  <select
                    id="gender"
                    required
                    className="select select-bordered w-full"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-control">
              <label className="label pb-1" htmlFor="email">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-control">
              <label className="label pb-1" htmlFor="password">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isLoginForm ? "current-password" : "new-password"}
                  required
                  placeholder="••••••••"
                  className="input input-bordered w-full pr-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-base-content/60 hover:text-base-content"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="alert alert-error py-2 text-sm">
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading && <span className="loading loading-spinner loading-sm" />}
              {isLoginForm ? "Log in" : "Sign up"}
            </button>
          </form>

          <p className="mt-2 text-center text-sm text-base-content/70">
            {isLoginForm ? "New to CommitHub? " : "Already have an account? "}
            <button
              type="button"
              onClick={toggleForm}
              className="link link-primary font-medium"
            >
              {isLoginForm ? "Create an account" : "Log in here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
