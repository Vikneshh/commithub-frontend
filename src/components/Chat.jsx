import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSocketConnection } from "../utils/socket";
const DUMMY_USER = {
  firstName: "Ada",
  lastName: "Lovelace",
  photoUrl:
    "https://images.pexels.com/photos/34232430/pexels-photo-34232430.jpeg",
  headline: "Full Stack Developer · React & Node",
};

const Chat = () => {
  const user = useSelector((store) => store.user);
  const { toUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const userId = user?._id;

  useEffect(() => {
    if (!userId) {
      return;
    }
    const socket = createSocketConnection();
    // After the page loads, quickly join the chat by using the socket emit.
    socket.emit("joinChat", { firstName: user.firstName, userId, toUserId });
    socket.on("messageReceived", ({ firstName, text }) => {
      setMessages((messages) => [...messages, { firstName, text }]);
    });

    return () => {
      // as soon as the page unmounts disconnect the socket
      socket.disconnect();
    };
  }, [userId, toUserId]);

  const sendMessage = () => {
    const socket = createSocketConnection();
    socket.emit("sendMessage", {
      firstName: user.firstName,
      userId,
      toUserId,
      text: newMessage,
    });
    setNewMessage("");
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
        <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto h-[60vh] bg-base-200/40">
          <div className="divider text-xs opacity-60">Today</div>

          {messages?.map((msg, index) => (
            <div key={index} className="chat chat-start">
              {!msg.self && (
                <div className="avatar chat-image">
                  <div className="w-8 rounded-full">
                    <img src={DUMMY_USER.photoUrl} alt={DUMMY_USER.firstName} />
                  </div>
                </div>
              )}
              <div className="chat-header text-xs opacity-60">
                {msg.firstName}
                <time className="ml-1 text-[10px]">2 hours ago</time>
              </div>
              <div className="chat-bubble">{msg.text}</div>
              <div className="chat-footer text-[10px] opacity-50">Seen</div>
            </div>
          ))}

          {/* Typing indicator */}
          <div className="chat chat-start">
            <div className="avatar chat-image">
              <div className="w-8 rounded-full">
                <img src={DUMMY_USER.photoUrl} alt={DUMMY_USER.firstName} />
              </div>
            </div>
            <div className="chat-bubble bg-base-100">
              <span className="loading loading-dots loading-sm"></span>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div className="flex items-center gap-2 px-4 py-3 border-t bg-base-100 border-base-300">
          {/* <button className="btn btn-ghost btn-circle btn-sm" title="Attach">
            📎
          </button> */}
          <input
            value={newMessage}
            type="text"
            placeholder={`Send Message here.`}
            className="flex-1 input input-bordered"
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button className="btn btn-primary" onClick={sendMessage}>
            Send
          </button>
        </div>

        <p className="px-4 pb-3 text-[10px] text-center opacity-40">
          Static preview · chat with user {toUserId}
        </p>
      </div>
    </div>
  );
};

export default Chat;
