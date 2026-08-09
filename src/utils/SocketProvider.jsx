import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSocketConnection } from "./socket";
import { SocketContext } from "./socketContext";
import {
  setOnlineUsers,
  addOnlineUser,
  removeOnlineUser,
  clearOnlineUsers,
} from "./onlineUsersSlice";

// one socket for the whole session. chat used to open its own and disconnect it on
// unmount, so we only had a connection while you were actually on the chat page. the
// green dot has to work everywhere else too, so the socket lives up here now.
export const SocketProvider = ({ children }) => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const [socket, setSocket] = useState(null);
  const userId = user?._id;

  useEffect(() => {
    // nobody logged in yet, nothing to connect to. the cleanup below has already
    // cleared everything out by this point anyway
    if (!userId) return;

    const connection = createSocketConnection();
    // the rule is there to stop derived state, but we can't open the socket until we
    // know who's logged in and everything below needs the instance passed down
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSocket(connection);

    const handleOnlineUsers = (userIds) => dispatch(setOnlineUsers(userIds));
    const handleUserOnline = ({ userId }) => dispatch(addOnlineUser(userId));
    const handleUserOffline = ({ userId }) => dispatch(removeOnlineUser(userId));
    // once the connection drops we've no idea who's still around, so clear the lot
    // instead of leaving old dots up
    const handleDisconnect = () => dispatch(clearOnlineUsers());

    connection.on("onlineUsers", handleOnlineUsers);
    connection.on("userOnline", handleUserOnline);
    connection.on("userOffline", handleUserOffline);
    connection.on("disconnect", handleDisconnect);

    return () => {
      connection.off("onlineUsers", handleOnlineUsers);
      connection.off("userOnline", handleUserOnline);
      connection.off("userOffline", handleUserOffline);
      connection.off("disconnect", handleDisconnect);
      connection.disconnect();
      setSocket(null);
      dispatch(clearOnlineUsers());
    };
  }, [userId, dispatch]);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export default SocketProvider;
