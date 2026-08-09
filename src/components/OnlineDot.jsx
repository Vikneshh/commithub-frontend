import { useSelector } from "react-redux";

const OnlineDot = ({ userId, className = "" }) => {
  const onlineUsers = useSelector((store) => store.onlineUsers);
  if (!userId || !onlineUsers.includes(userId)) return null;

  // the corner of the box sits outside a round photo, so pull the dot back in. a
  // percentage and not a fixed nudge, the avatars aren't all the same size
  return (
    <span
      title="Online"
      aria-label="Online"
      role="img"
      className={`absolute bottom-[10%] right-[10%] h-2.5 w-2.5 rounded-full bg-success ring-2 ring-base-200 ${className}`}
    />
  );
};

export default OnlineDot;
