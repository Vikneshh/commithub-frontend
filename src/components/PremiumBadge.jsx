import { getMembership } from "../utils/premium";
import OnlineDot from "./OnlineDot";

const SEAL_PATH =
  "M21.37,12c0,1-.86,1.79-1.14,2.67s-.1,2.08-.65,2.83-1.73.94-2.5,1.49-1.28,1.62-2.18,1.92S13,20.65,12,20.65s-2,.55-2.9.27S7.67,19.55,6.92,19,5,18.28,4.42,17.51s-.35-1.92-.65-2.83S2.63,13,2.63,12s.86-1.8,1.14-2.68.1-2.08.65-2.83S6.15,5.56,6.92,5,8.2,3.39,9.1,3.09s1.93.27,2.9.27,2-.55,2.9-.27S16.33,4.46,17.08,5s1.94.72,2.5,1.49.35,1.92.65,2.83S21.37,11,21.37,12Z";

export const VerifiedTick = ({ user, className = "h-5 w-5", title }) => {
  const { isPremium, tier } = getMembership(user);
  if (!isPremium) return null;

  const label = title || `${tier.label} member · verified`;

  return (
    <span
      title={label}
      aria-label={label}
      role="img"
      className={`inline-flex shrink-0 ${tier.tick}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={className}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d={SEAL_PATH} fill="currentColor" />
        <polyline
          points="8 12 11 15 16 10"
          fill="none"
          className="stroke-white"
        />
        <path
          d={SEAL_PATH}
          fill="none"
          stroke="currentColor"
          className="opacity-60"
        />
      </svg>
    </span>
  );
};

export const PremiumChip = ({ user, className = "" }) => {
  const { isPremium, tier } = getMembership(user);
  if (!isPremium) return null;

  return (
    <span
      className={`badge badge-sm gap-1 border font-medium ${tier.chip} ${className}`}
    >
      <span aria-hidden="true">{tier.emoji}</span>
      {tier.label}
    </span>
  );
};

export const PremiumAvatar = ({
  user,
  children,
  className = "",
  showOnline = false,
}) => {
  const { isPremium, tier } = getMembership(user);

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={
          isPremium
            ? `premium-ring rounded-full ring-2 ring-offset-2 ring-offset-base-200 ${tier.ring}`
            : ""
        }
      >
        {children}
      </div>
      {showOnline && <OnlineDot userId={user?._id} />}
      {isPremium && (
        <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-base-200 p-px">
          <VerifiedTick user={user} className="h-5 w-5 drop-shadow" />
        </span>
      )}
    </div>
  );
};

export default VerifiedTick;
