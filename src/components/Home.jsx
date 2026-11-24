import { lazy } from "react";
import { useSelector } from "react-redux";

const Feed = lazy(() => import("./Feed"));
const Landing = lazy(() => import("./Landing"));

// "/" is the feed once you're in and the landing page before that, same as most
// sites. both lazy so a logged in user never downloads the landing page (or motion)
const Home = () => {
  const user = useSelector((store) => store.user);
  return user ? <Feed /> : <Landing />;
};

export default Home;
