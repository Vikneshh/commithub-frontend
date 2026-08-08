import io from "socket.io-client";
import { BASE_URL } from "../utils/constants";

export const createSocketConnection = () => {
  const options = {
    // withCredentials so the login cookie rides along and the server can tell who we are
    withCredentials: true,
    // socket.io hands back the same cached socket for a url by default, so a disconnect in one place would break the connection out from under another.forceNew gives whoever calls this their own socket to own and clean up.
    forceNew: true,
  };

  if (location.hostname === "localhost") {
    return io(BASE_URL, options);
  }

  // once deployed BASE_URL is just "/api", and socket.io reads a leading slash as a namespace instead of a path. so connect to the root and tell it the path.
  return io("/", { ...options, path: "/api/socket.io" });
};
