import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import ErrorPage from "./ErrorPage";
import { addRequests } from "../utils/requestsSlice";

const Requests = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();
  const showRequests = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      });
      console.log(response.data.connection);
      dispatch(addRequests(response?.data?.connection));
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    showRequests();
  }, []);
  if (error) {
    return <ErrorPage />;
  }
  if (loading)
    return (
      <p className="text-center text-xl my-20">
        <span className="loading loading-spinner loading-lg"></span>
      </p>
    );
  if (requests.length === 0) {
    return (
      <>
        <h1 className="text-center mt-10 text-xl font-semibold">
          No Requests Found
        </h1>
      </>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-6 p-8">
      {requests.map((user) => (
        <div key={user._id} className="card bg-base-200 shadow-xl w-80">
          <figure className="pt-6">
            <img
              src={user.fromUserId.photoUrl}
              alt={user.fromUserId.firstName}
              className="w-24 h-24 rounded-full object-cover"
            />
          </figure>

          <div className="card-body items-center text-center">
            <h2 className="card-title">
              {user.fromUserId.firstName.charAt(0).toUpperCase() +
                user.fromUserId.firstName.slice(1)}{" "}
              {user.fromUserId.lastName.charAt(0).toUpperCase() +
                user.fromUserId.lastName.slice(1)}
            </h2>

            {user.fromUserId.age && (
              <p>
                <span className="font-bold">Age:</span> {user.fromUserId.age}
              </p>
            )}

            <p>
              <span className="font-bold">Gender:</span>{" "}
              {user.fromUserId.gender.charAt(0).toUpperCase() +
                user.fromUserId.gender.slice(1)}
            </p>
          </div>
          <div className="flex items-center justify-center">
            <button className="btn btn-primary mx-2">Accept</button>
            <button className="btn btn-error mx-2">Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Requests;
