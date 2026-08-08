import { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { removeUserFromFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";
import { getMembership } from "../utils/premium";
import { VerifiedTick } from "./PremiumBadge";

const FALLBACK_PHOTO =
  "https://api.dicebear.com/9.x/initials/svg?seed=Dev&backgroundType=gradientLinear";

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

const XIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const HeartIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
  </svg>
);

const UserCard = ({ user, preview = false }) => {
  const { firstName, lastName, photoUrl, age, gender, about } = user || {};
  const dispatch = useDispatch();
  const [pending, setPending] = useState(null);
  const { isPremium, tier } = getMembership(user);

  const handleUserChoice = async (status) => {
    if (!user?._id) return;
    setPending(status);
    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${user._id}`,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(user._id));
    } catch (err) {
      console.error(err);
      setPending(null);
    }
  };

  return (
    <article
      className={`hover-lift animate-scale-in card w-full max-w-sm overflow-hidden border bg-base-200 shadow-xl ${
        isPremium ? tier.card : "border-base-300"
      }`}
    >
      <figure className="relative aspect-4/5 w-full bg-base-300">
        {isPremium && (
          <span
            className={`badge badge-sm absolute left-3 top-3 z-10 gap-1 border font-medium backdrop-blur-sm ${tier.chip}`}
          >
            <span aria-hidden="true">{tier.emoji}</span>
            {tier.label} member
          </span>
        )}
        <img
          src={photoUrl || FALLBACK_PHOTO}
          alt={`${firstName || "Developer"}'s profile`}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_PHOTO;
          }}
        />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-4 pt-10">
          <h2 className="flex items-center gap-1.5 text-xl font-bold text-white">
            <span>
              {cap(firstName)} {cap(lastName)}
              {age ? <span className="font-normal">, {age}</span> : null}
            </span>
            <VerifiedTick user={user} className="h-5 w-5 drop-shadow" />
          </h2>
          {gender && (
            <span className="badge badge-sm mt-1 border-none bg-white/20 text-white">
              {cap(gender)}
            </span>
          )}
        </div>
      </figure>

      <div className="card-body gap-4 p-5">
        <p className="min-h-12 text-sm leading-relaxed text-base-content/80">
          {about || "This developer hasn't written a bio yet."}
        </p>

        {!preview && (
          <div className="card-actions grid grid-cols-2 gap-3">
            <button
              className="btn btn-outline gap-2"
              disabled={pending !== null}
              onClick={() => handleUserChoice("ignored")}
            >
              {pending === "ignored" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <XIcon className="h-5 w-5" />
                  Ignore
                </>
              )}
            </button>
            <button
              className="btn btn-primary gap-2"
              disabled={pending !== null}
              onClick={() => handleUserChoice("interested")}
            >
              {pending === "interested" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <HeartIcon className="h-5 w-5" />
                  Interested
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

export default UserCard;
