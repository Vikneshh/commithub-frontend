import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSocketConnection } from "../utils/socket";
import { BASE_URL } from "../utils/constants";
import { getErrorMessage } from "../utils/getErrorMessage";
import axios from "axios";
const DUMMY_USER = {
  firstName: "Ada",
  lastName: "Lovelace",
  photoUrl:
    "https://images.pexels.com/photos/34232430/pexels-photo-34232430.jpeg",
  headline: "Full Stack Developer · React & Node",
};

// names come out of the db in whatever case they were typed in, tidy them up here
const capitalize = (name) => {
  if (!name) return "";
  return name.charAt(0).toUpperCase() + name.slice(1);
};

const formatTime = (createdAt) => {
  if (!createdAt) return "";
  return new Date(createdAt).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
};

// show Today or Yesterday if it's recent, otherwise just the date.
const formatDayLabel = (createdAt) => {
  if (!createdAt) return "";
  const date = new Date(createdAt);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const isSameDay = (a, b) => a.toDateString() === b.toDateString();

  if (isSameDay(date, today)) return "Today";
  if (isSameDay(date, yesterday)) return "Yesterday";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const Chat = () => {
  const user = useSelector((store) => store.user);
  const { toUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [showJumpButton, setShowJumpButton] = useState(false);
  const [error, setError] = useState("");
  const userId = user?._id;

  // the one socket this chat owns, so sending reuses it instead of opening another
  const socketRef = useRef(null);
  const messagesBoxRef = useRef(null);
  // whether the user is sitting at the bottom, kept in a ref so it doesn't re-run the scroll effect
  const atBottomRef = useRef(true);
  const didFirstScrollRef = useRef(false);

  const scrollToBottom = (behavior) => {
    const box = messagesBoxRef.current;
    if (!box) return;
    box.scrollTo({ top: box.scrollHeight, behavior });
  };

  const handleScroll = () => {
    const box = messagesBoxRef.current;
    if (!box) return;
    // a little slack so being a few px off still counts as "at the bottom"
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    atBottomRef.current = nearBottom;
    setShowJumpButton(!nearBottom);
  };

  const jumpToLatest = () => {
    atBottomRef.current = true;
    setShowJumpButton(false);
    scrollToBottom("smooth");
  };

  useEffect(() => {
    // opening a different chat, so start at the bottom again
    atBottomRef.current = true;
    didFirstScrollRef.current = false;
  }, [toUserId]);

  useEffect(() => {
    if (!messages.length) return;

    // land straight at the newest message the first time a chat loads, no animation
    if (!didFirstScrollRef.current) {
      didFirstScrollRef.current = true;
      scrollToBottom("auto");
      return;
    }

    // otherwise only follow along if they haven't scrolled up to read older stuff
    if (atBottomRef.current) scrollToBottom("smooth");
  }, [messages]);

  useEffect(() => {
    let ignore = false;

    const fetchChatMessages = async () => {
      try {
        const chat = await axios.get(BASE_URL + "/chat/" + toUserId, {
          withCredentials: true,
        });

        const chatMessages = chat?.data?.messages?.map((msg) => {
          const { senderId, text, createdAt } = msg;
          return {
            firstName: senderId?.firstName,
            lastName: senderId?.lastName,
            text,
            createdAt,
          };
        });

        // if we already switched to another chat, throw this response away
        if (!ignore) {
          setError("");
          setMessages(chatMessages || []);
        }
      } catch (err) {
        // happens if you aren't connected with them anymore
        if (!ignore) setError(getErrorMessage(err));
      }
    };

    fetchChatMessages();

    return () => {
      ignore = true;
    };
  }, [toUserId]);

  useEffect(() => {
    if (!userId) {
      return;
    }
    const socket = createSocketConnection();
    socketRef.current = socket;

    // After the page loads, quickly join the chat by using the socket emit.
    // the server works out who we are from the cookie, so only the other id goes up
    socket.emit("joinChat", { toUserId });

    const handleMessageReceived = ({ firstName, lastName, text, createdAt }) => {
      setMessages((messages) => [
        ...messages,
        { firstName, lastName, text, createdAt },
      ]);
    };

    socket.on("messageReceived", handleMessageReceived);

    return () => {
      // as soon as the page unmounts disconnect the socket. take the listener off
      // first, otherwise a leftover one doubles up every message on the next mount.
      socket.off("messageReceived", handleMessageReceived);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [userId, toUserId]);

  const sendMessage = (e) => {
    // otherwise the form reloads the whole page
    e?.preventDefault();

    // don't fire off blank messages
    if (!newMessage.trim()) return;

    // reuse the connection we already joined the room with
    const socket = socketRef.current;
    if (!socket) return;

    socket.emit("sendMessage", {
      toUserId,
      text: newMessage.trim(),
    });
    setNewMessage("");
    // sending something means you want to see it, even if you were scrolled up
    atBottomRef.current = true;
  };

  return (
    <div className="flex justify-center px-4 py-6 bg-base-200 min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col w-full max-w-3xl overflow-hidden border shadow-xl card bg-base-100 border-base-300">
        {/* Header */}
        {/* <div className="flex items-center gap-3 px-4 py-3 border-b bg-base-100 border-base-300">
          <div className="avatar avatar-online">
            <div className="w-10 rounded-full ring-2 ring-primary/30">
              <img src={DUMMY_USER.photoUrl} alt={DUMMY_USER.firstName} />
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="font-semibold truncate">
              {DUMMY_USER.firstName} {DUMMY_USER.lastName}
            </h2>
            <p className="text-xs truncate opacity-60">{DUMMY_USER.headline}</p>
          </div>
          <div className="ml-auto badge badge-soft badge-success badge-sm">
            Online
          </div>
        </div> */}

        {/* Messages */}
        <div className="relative flex-1">
          <div
            ref={messagesBoxRef}
            onScroll={handleScroll}
            className="px-4 py-6 space-y-1 overflow-y-auto h-[80vh] bg-base-200/40"
          >
            {error && (
              <div className="alert alert-error alert-soft">
                <span>{error}</span>
              </div>
            )}

            {messages?.map((msg, index) => {
              const dayLabel = formatDayLabel(msg.createdAt);
              const showDayDivider =
                dayLabel &&
                dayLabel !== formatDayLabel(messages[index - 1]?.createdAt);

              return (
                <React.Fragment key={index}>
                  {showDayDivider && (
                    <div className="divider text-xs opacity-60">{dayLabel}</div>
                  )}
                  <div
                    className={`chat ${user.firstName === msg.firstName ? "chat-end" : "chat-start"}`}
                  >
                    <div className="avatar chat-image">
                      <div className="w-8 rounded-full">
                        <img
                          src={DUMMY_USER.photoUrl}
                          alt={DUMMY_USER.firstName}
                        />
                      </div>
                    </div>
                    <div className="mb-1 text-xs chat-header opacity-60">
                      {`${capitalize(msg.firstName)} ${capitalize(msg.lastName)}`.trim()}
                    </div>
                    <div className="chat-bubble">
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      {msg.createdAt && (
                        <time
                          className="block mt-1 text-right text-[10px] opacity-60"
                          dateTime={msg.createdAt}
                          title={new Date(msg.createdAt).toLocaleString()}
                        >
                          {formatTime(msg.createdAt)}
                        </time>
                      )}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* only pops up when you've scrolled away from the newest message */}
          {showJumpButton && (
            <button
              onClick={jumpToLatest}
              className="absolute -translate-x-1/2 shadow-lg btn btn-circle btn-sm btn-primary bottom-4 left-1/2"
              title="Jump to latest"
            >
              ↓
            </button>
          )}
        </div>

        {/* Composer */}
        {/* a form so hitting enter in the box sends it, same as clicking Send */}
        <form
          onSubmit={sendMessage}
          className="flex items-center gap-2 px-4 py-3 border-t bg-base-100 border-base-300"
        >
          {/* <button className="btn btn-ghost btn-circle btn-sm" title="Attach">
            📎
          </button> */}
          <input
            value={newMessage}
            type="text"
            maxLength={1000}
            placeholder={`Send Message here.`}
            className="flex-1 input input-bordered"
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!newMessage.trim()}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
