import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Spinner from "./Spinner";
import { addUser } from "../utils/userSlice";
import { BASE_URL, PUBLIC_PATHS } from "../utils/constants";

const Body = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const userData = useSelector((store) => store.user);
  const [checkingAuth, setCheckingAuth] = useState(!userData);

  useEffect(() => {
    if (userData) return;

    let cancelled = false;

    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile/view`, {
          withCredentials: true,
        });
        if (!cancelled) dispatch(addUser(res.data));
      } catch (err) {
        if (err.response?.status !== 401) console.error(err);
      } finally {
        if (!cancelled) setCheckingAuth(false);
      }
    };

    fetchUser();
    return () => {
      cancelled = true;
    };
  }, []);

  const isPublic = PUBLIC_PATHS.includes(location.pathname);

  return (
    <div className="flex min-h-dvh flex-col bg-base-100 text-base-content">
      <Navbar />
      <main className="flex-1">
        {checkingAuth ? (
          <Spinner label="Getting things ready…" />
        ) : !userData && !isPublic ? (
          // homepage and not /login, let them see what this is and click through themselves
          <Navigate to="/" replace />
        ) : (
          <Outlet />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Body;
