import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addRequests, removeRequest } from "../utils/requestsSlice";
import ErrorPage from "./ErrorPage";
import EmptyState from "./EmptyState";
import Spinner from "./Spinner";
import { getMembership } from "../utils/premium";
import { PremiumAvatar, PremiumChip, VerifiedTick } from "./PremiumBadge";
import { XIcon, CheckIcon } from "./Icons";

const FALLBACK_PHOTO =
  "https://api.dicebear.com/9.x/initials/svg?seed=Dev&backgroundType=gradientLinear";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [pendingId, setPendingId] = useState(null);
  const [toast, setToast] = useState(null);
  const didFetch = useRef(false);

  const load = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      });
      dispatch(addRequests(response?.data?.connection ?? []));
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

  const reviewRequest = async (status, _id) => {
    setPendingId(_id);
    try {
      await axios.post(
        `${BASE_URL}/request/review/${status}/${_id}`,
        {},
        { withCredentials: true },
      );
      dispatch(removeRequest(_id));
      setToast({
        type: "success",
        message:
          status === "accepted" ? "Request accepted!" : "Request rejected.",
      });
      setTimeout(() => setToast(null), 2500);
    } catch (err) {
      console.error(err);
      setToast({ type: "error", message: "Couldn't process that. Try again." });
      setTimeout(() => setToast(null), 2500);
    } finally {
      setPendingId(null);
    }
  };

  useEffect(() => {
    if (!didFetch.current) {
      didFetch.current = true;
      load();
    }
  }, []);

  if (loading) return <Spinner label="Loading your requests…" />;
  if (error) return <ErrorPage onRetry={retry} />;

  if (!requests || requests.length === 0) {
    return (
      <EmptyState
        icon="📨"
        title="No pending requests"
        message="When developers are interested in connecting, their requests show up here."
        actionLabel="Find developers"
        actionTo="/"
      />
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-8 text-center text-2xl font-bold tracking-tight sm:text-3xl">
        Connection requests
      </h1>

      <div className="flex flex-col gap-4">
        {requests.map((req, i) => {
          const person = req.fromUserId || {};
          const busy = pendingId === req._id;
          const { isPremium, tier } = getMembership(person);
          return (
            <article
              key={req._id}
              style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}
              className={`animate-fade-up card border bg-base-200 shadow-md ${
                isPremium ? tier.card : "border-base-300"
              }`}
            >
              <div className="card-body flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-4">
                  <PremiumAvatar user={person} className="shrink-0">
                    <img
                      src={person.photoUrl || FALLBACK_PHOTO}
                      alt={`${person.firstName || "Developer"}'s avatar`}
                      loading="lazy"
                      className={`h-16 w-16 rounded-full object-cover ${
                        isPremium
                          ? ""
                          : "ring-2 ring-primary/30 ring-offset-2 ring-offset-base-200"
                      }`}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_PHOTO;
                      }}
                    />
                  </PremiumAvatar>
                  <div className="text-center sm:text-left">
                    <h2 className="flex items-center justify-center gap-1.5 text-lg font-semibold sm:justify-start">
                      {cap(person.firstName)} {cap(person.lastName)}
                      <VerifiedTick user={person} />
                    </h2>
                    <div className="mt-1 flex flex-wrap justify-center gap-2 sm:justify-start">
                      <PremiumChip user={person} />
                      {person.age && (
                        <span className="badge badge-ghost badge-sm">
                          {person.age} yrs
                        </span>
                      )}
                      {person.gender && (
                        <span className="badge badge-ghost badge-sm">
                          {cap(person.gender)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* the title and aria-label are the only thing naming these, don't drop them */}
                <div className="flex shrink-0 justify-center gap-4">
                  <button
                    className="btn btn-circle btn-swipe btn-swipe-no h-12 w-12"
                    disabled={busy}
                    onClick={() => reviewRequest("rejected", req._id)}
                    title="Reject"
                    aria-label={`Reject ${cap(person.firstName)}'s request`}
                  >
                    {busy ? (
                      <span className="loading loading-spinner loading-sm" />
                    ) : (
                      <XIcon className="h-6 w-6" />
                    )}
                  </button>
                  <button
                    className="btn btn-circle btn-swipe btn-swipe-ok h-12 w-12"
                    disabled={busy}
                    onClick={() => reviewRequest("accepted", req._id)}
                    title="Accept"
                    aria-label={`Accept ${cap(person.firstName)}'s request`}
                  >
                    {busy ? (
                      <span className="loading loading-spinner loading-sm" />
                    ) : (
                      <CheckIcon className="h-6 w-6" />
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {toast && (
        <div className="toast toast-top toast-end z-50">
          <div
            className={`alert ${
              toast.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Requests;
