import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";
import ErrorPage from "./ErrorPage";
import EmptyState from "./EmptyState";
import Spinner from "./Spinner";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(!feed);
  const [error, setError] = useState(false);
  const didFetch = useRef(false);

  const load = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/feed`, {
        withCredentials: true,
      });
      dispatch(addFeed(response.data.data));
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
    if (!feed && !didFetch.current) {
      didFetch.current = true;
      load();
    }
  }, []);

  if (loading) return <Spinner label="Finding developers near you…" />;
  if (error) return <ErrorPage onRetry={retry} />;

  if (!feed || feed.length === 0) {
    return (
      <EmptyState
        icon="🎉"
        title="You're all caught up"
        message="No new developers to show right now. Check back soon for more matches."
      />
    );
  }

  return (
    <section className="flex flex-col items-center px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Discover developers
        </h1>
        <p className="mt-1 text-sm text-base-content/60">
          Go through profiles and start connecting.
        </p>
      </div>
      <UserCard key={feed[0]._id} user={feed[0]} />
    </section>
  );
};

export default Feed;
