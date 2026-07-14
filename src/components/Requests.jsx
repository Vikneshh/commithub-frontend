import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import ErrorPage from "./ErrorPage";
import { addRequests, removeRequest } from "../utils/requestsSlice";

const Requests = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const requests = useSelector((store) => store.requests);
  const [toast, setToast] = useState(null);
  const dispatch = useDispatch();
  const showRequests = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      });
      dispatch(addRequests(response?.data?.connection));
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  const requestReview = async (status, _id) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/request/review/${status}/${_id}`,
        {},
        {
          withCredentials: true,
        },
      );

      setToast({
        type: "success",
        message:
          status === "accepted"
            ? "Request accepted successfully!"
            : "Request rejected successfully!",
      });
      setTimeout(() => {
        dispatch(removeRequest(_id));
        setToast(null);
      }, 3000);
    } catch (err) {
      console.error(err);
      setError(true);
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
    <>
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
              <button
                className="btn btn-error mx-2"
                onClick={() => requestReview("rejected", user._id)}
              >
                Reject
              </button>
              <button
                className="btn btn-primary mx-2"
                onClick={() => requestReview("accepted", user._id)}
              >
                Accept
              </button>
            </div>
          </div>
        ))}
      </div>
      {toast && (
        <div className="toast toast-top toast-end">
          <div
            className={`alert ${
              toast.type === "success" ? "alert-success" : "alert-error"
            }`}
          >
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Requests;
