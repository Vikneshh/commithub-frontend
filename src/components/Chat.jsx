import React from "react";
import { useParams } from "react-router-dom";

const DUMMY_USER = {
  firstName: "Ada",
  lastName: "Lovelace",
  photoUrl: "https://avatar.iran.liara.run/public/girl",
  headline: "Full Stack Developer · React & Node",
};

const DUMMY_MESSAGES = [
  {
    id: 1,
    self: false,
    text: "Hey! Saw your profile on the feed — you work with React and Node too?",
    time: "10:24 AM",
  },
  {
    id: 2,
    self: true,
    text: "Hey Ada! Yep, mostly MERN stack. Currently building a devTinder style app 😄",
    time: "10:26 AM",
  },
  {
    id: 3,
    self: false,
    text: "That's awesome. Are you using socket.io for the chat part?",
    time: "10:27 AM",
  },
  {
    id: 4,
    self: true,
    text: "That's the plan! Right now this window is just static UI though.",
    time: "10:28 AM",
  },
  {
    id: 5,
    self: false,
    text: "Ship it 🚀 Let me know if you want a pair-programming session this weekend.",
    time: "10:30 AM",
  },
];

const Chat = () => {
  const { toUserId } = useParams();

  return (
    <div className="flex justify-center px-4 py-6 bg-base-200 min-h-[calc(100vh-8rem)]">
      <div className="flex flex-col w-full max-w-3xl overflow-hidden border shadow-xl card bg-base-100 border-base-300">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b bg-base-100 border-base-300">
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
        </div>

        {/* Messages */}
        <div className="flex-1 px-4 py-6 space-y-1 overflow-y-auto h-[60vh] bg-base-200/40">
          <div className="divider text-xs opacity-60">Today</div>

          {DUMMY_MESSAGES.map((msg) => (
            <div
              key={msg.id}
              className={`chat ${msg.self ? "chat-end" : "chat-start"}`}
            >
              {!msg.self && (
                <div className="avatar chat-image">
                  <div className="w-8 rounded-full">
                    <img src={DUMMY_USER.photoUrl} alt={DUMMY_USER.firstName} />
                  </div>
                </div>
              )}
              <div className="chat-header text-xs opacity-60">
                {msg.self ? "You" : DUMMY_USER.firstName}
                <time className="ml-1 text-[10px]">{msg.time}</time>
              </div>
              <div
                className={`chat-bubble ${
                  msg.self ? "chat-bubble-primary" : "bg-base-100"
                }`}
              >
                {msg.text}
              </div>
              {msg.self && (
                <div className="chat-footer text-[10px] opacity-50">Seen</div>
              )}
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
          <button className="btn btn-ghost btn-circle btn-sm" title="Attach">
            📎
          </button>
          <input
            type="text"
            placeholder={`Message ${DUMMY_USER.firstName}...`}
            className="flex-1 input input-bordered"
            disabled
          />
          <button className="btn btn-primary" disabled>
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
