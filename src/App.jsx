import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { appStore } from "./utils/appStore";
import { SocketProvider } from "./utils/SocketProvider";
import Body from "./components/Body";
import Spinner from "./components/Spinner";
import Chat from "./components/Chat";

const Home = lazy(() => import("./components/Home"));
const Login = lazy(() => import("./components/Login"));
const Profile = lazy(() => import("./components/Profile"));
const Connections = lazy(() => import("./components/Connections"));
const Requests = lazy(() => import("./components/Requests"));
const Premium = lazy(() => import("./components/Premium"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./components/TermsAndConditions"));
const RefundPolicy = lazy(() => import("./components/RefundPolicy"));
const NotFound = lazy(() => import("./components/NotFound"));

function App() {
  return (
    <Provider store={appStore}>
      <SocketProvider>
        <BrowserRouter>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/" element={<Body />}>
                <Route index element={<Home />} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Login />} />
                <Route path="profile" element={<Profile />} />
                <Route path="connections" element={<Connections />} />
                <Route path="requests" element={<Requests />} />
                <Route path="premium" element={<Premium />} />
                <Route path="chat/:toUserId" element={<Chat />} />
                <Route path="privacy-policy" element={<PrivacyPolicy />} />
                <Route
                  path="terms-and-conditions"
                  element={<TermsAndConditions />}
                />
                <Route path="refund-policy" element={<RefundPolicy />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SocketProvider>
    </Provider>
  );
}

export default App;
