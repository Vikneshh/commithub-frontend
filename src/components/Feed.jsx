import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";
import ErrorPage from "./ErrorPage";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const getFeed = async () => {
    if (feed) return;
    try {
      const response = await axios.get(`${BASE_URL}/feed`, {
        withCredentials: true,
      });
      dispatch(addFeed(response.data.data));
    } catch (err) {
      <ErrorPage />;
    }
  };
  useEffect(() => {
    getFeed();
  }, []);
  if (!feed) return;
  if (feed.length <= 0)
    return (
      <h1 className="text-2xl text-center font-medium">No new Users Found</h1>
    );
  return (
    feed && (
      <div className="flex justify-center my-10">
        <UserCard user={feed?.[0]} />
      </div>
    )
  );
};

export default Feed;
