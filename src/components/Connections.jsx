import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addConnection } from "../utils/connectionsSlice";
import ErrorPage from "./ErrorPage";
import EmptyState from "./EmptyState";
import Spinner from "./Spinner";
import { Link } from "react-router-dom";
import { getMembership } from "../utils/premium";
import { PremiumAvatar, PremiumChip, VerifiedTick } from "./PremiumBadge";

const FALLBACK_PHOTO =
  "https://api.dicebear.com/9.x/initials/svg?seed=Dev&backgroundType=gradientLinear";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

// gold shows up first, then silver, then everyone else
const rank = (user) => {
  const tier = getMembership(user).tier?.id;
  if (tier === "gold") return 0;
  if (tier === "silver") return 1;
  return 2;
};

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(!connections);
  const [error, setError] = useState(false);
  const didFetch = useRef(false);

  const sortedConnections = useMemo(
    () => (connections ? [...connections].sort((a, b) => rank(a) - rank(b)) : []),
    [connections],
  );

  const load = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/connections`, {
        withCredentials: true,
      });
      dispatch(addConnection(response?.data?.data ?? response?.data));
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const retry = () => {
    setError(false);
    setLoading(true);
    load();
  };

  useEffect(() => {
    if (!didFetch.current) {
      didFetch.current = true;
      load();
    }
  }, []);

  if (loading) return <Spinner label="Loading your connections…" />;
  if (error) return <ErrorPage onRetry={retry} />;

  if (!connections || connections.length === 0) {
    return (
      <EmptyState
        icon="🤝"
        title="No connections yet"
        message="Start swiping to match with developers and grow your network."
        actionLabel="Find developers"
        actionTo="/"
      />
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">
        Your connections
      </h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedConnections.map((user, i) => {
          const { isPremium, tier } = getMembership(user);
          return (
          <article
            key={user._id}
            style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}
            className={`hover-lift animate-fade-up card border bg-base-200 shadow-md ${
              isPremium ? tier.card : "border-base-300"
            }`}
          >
            <div className="card-body items-center gap-2 p-6 text-center">
              <PremiumAvatar user={user}>
                <img
                  src={user.photoUrl || FALLBACK_PHOTO}
                  alt={`${user.firstName}'s avatar`}
                  loading="lazy"
                  className={`h-24 w-24 rounded-full object-cover ${
                    isPremium
                      ? ""
                      : "ring-2 ring-primary/30 ring-offset-2 ring-offset-base-200"
                  }`}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_PHOTO;
                  }}
                />
              </PremiumAvatar>
              <h2 className="mt-2 flex items-center justify-center gap-1.5 text-lg font-semibold">
                {cap(user.firstName)} {cap(user.lastName)}
                <VerifiedTick user={user} />
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                <PremiumChip user={user} />
                {user.age && (
                  <span className="badge badge-ghost">{user.age} yrs</span>
                )}
                {user.gender && (
                  <span className="badge badge-ghost">{cap(user.gender)}</span>
                )}
              </div>
              {user.about && (
                <p className="mt-1 line-clamp-2 text-sm text-base-content/70">
                  {user.about}
                </p>
              )}
              {user && (<Link to={"/chat/"+user._id}>
                <button className="btn btn-primary flex-1 sm:flex-none">
                  Start a Chat
                </button>
              </Link>)}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
};

export default Connections;
