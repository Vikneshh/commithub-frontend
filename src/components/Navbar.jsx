import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import { useTheme } from "../utils/useTheme";
import { getMembership } from "../utils/premium";
import { VerifiedTick } from "./PremiumBadge";
import { defaultAvatar } from "../utils/defaultAvatar";

const navLinks = [
  { to: "/", label: "Feed", end: true },
  { to: "/connections", label: "Connections" },
  { to: "/requests", label: "Requests" },
  { to: "/premium", label: "Premium" },
];

const Navbar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { isPremium, tier } = getMembership(user);

  const handleLogout = async () => {
    try {
      await axios.post(`${BASE_URL}/logout`, {}, { withCredentials: true });
      dispatch(removeUser());
      navigate("/");
    } catch (err) {
      console.error("Error while logging out:", err);
    }
  };

  const closeMenu = () => document.activeElement?.blur();

  return (
    <header className="sticky top-0 z-50 border-b border-base-300/70 bg-base-100/80 backdrop-blur-md">
      <div className="navbar mx-auto max-w-6xl px-4">
        <div className="flex-1">
          <Link
            to="/"
            className="btn btn-ghost gap-2 px-2 text-lg font-bold tracking-tight"
          >
            <span className="text-xl">🧑‍💻</span>
            <span className="font-display bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              CommitHub
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? "🌙" : "☀️"}
          </button>

          {/* no point offering the page you're already on */}
          {!user && (
            <div className="ml-1 flex items-center gap-1">
              {pathname !== "/login" && (
                <Link to="/login" className="btn btn-ghost btn-sm font-medium">
                  Log in
                </Link>
              )}
              {pathname !== "/signup" && (
                <Link to="/signup" className="btn btn-primary btn-sm">
                  Get started
                </Link>
              )}
            </div>
          )}

          {user && (
            <>
              <nav className="mr-1 hidden items-center gap-1 md:flex">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `btn btn-ghost btn-sm font-medium ${
                        isActive ? "text-primary" : "text-base-content/70"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar relative"
                  aria-label="Open account menu"
                >
                  <div
                    className={`w-9 rounded-full ring-2 ring-offset-2 ring-offset-base-100 ${
                      isPremium
                        ? `premium-ring ${tier.ring}`
                        : "ring-primary/40"
                    }`}
                  >
                    <img
                      src={user.photoUrl || defaultAvatar(user.gender)}
                      alt={`${user.firstName}'s avatar`}
                      onError={(e) => {
                        e.currentTarget.src = defaultAvatar(user.gender);
                      }}
                    />
                  </div>
                  {isPremium && (
                    <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-base-100 p-px">
                      <VerifiedTick user={user} className="h-4 w-4" />
                    </span>
                  )}
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content menu-sm z-50 mt-3 w-56 gap-1 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
                >
                  <li className="menu-title flex-row items-center gap-1.5 truncate">
                    <span className="truncate">Hi, {user.firstName} 👋</span>
                    <VerifiedTick user={user} className="h-4 w-4" />
                  </li>
                  <li className="md:hidden">
                    <Link to="/" onClick={closeMenu}>
                      Feed
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/profile"
                      onClick={closeMenu}
                      className="justify-between"
                    >
                      Profile <span className="badge badge-primary badge-sm">New</span>
                    </Link>
                  </li>
                  <li className="md:hidden">
                    <Link to="/connections" onClick={closeMenu}>
                      Connections
                    </Link>
                  </li>
                  <li className="md:hidden">
                    <Link to="/requests" onClick={closeMenu}>
                      Requests
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/premium"
                      onClick={closeMenu}
                      className="justify-between"
                    >
                      {isPremium ? "Your membership" : "Premium"}
                      {isPremium ? (
                        <span
                          className={`badge badge-sm gap-1 border font-medium ${tier.chip}`}
                        >
                          <span aria-hidden="true">{tier.emoji}</span>
                          {tier.label}
                        </span>
                      ) : (
                        <span className="badge badge-secondary badge-sm">Pro</span>
                      )}
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        closeMenu();
                        handleLogout();
                      }}
                      className="text-error"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
