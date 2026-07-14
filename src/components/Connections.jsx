import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import ErrorPage from "./ErrorPage";
import { useNavigate } from "react-router-dom";
import { addConnection } from "../utils/connectionsSlice";

const Connections = () => {
  const navigate = useNavigate();
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();
  const showConnections = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/user/connections`, {
        withCredentials: true,
      });
      dispatch(addConnection(response?.data));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    showConnections();
  }, []);

  const showNewPeople = () => {
    navigate("/");
  };
  if (!connections) return <ErrorPage />;
  if (connections.length === 0) {
    return (
      <>
        <h1 className="text-center mt-10 text-xl font-semibold">
          No Connections Found
        </h1>
        <div className="flex justify-center my-5">
          <button className="btn btn-secondary" onClick={showNewPeople}>
            Connect with people
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-6 p-8">
      {connections?.map((user) => (
        <div key={user._id} className="card bg-base-200 shadow-xl w-80">
          <figure className="pt-6">
            <img
              src={user.photoUrl}
              alt={user.firstName}
              className="w-24 h-24 rounded-full object-cover"
            />
          </figure>

          <div className="card-body items-center text-center">
            <h2 className="card-title">
              {user.firstName} {user.lastName}
            </h2>

            {user.age && (
              <p>
                <span className="font-bold">Age:</span> {user.age}
              </p>
            )}

            <p>
              <span className="font-bold">Gender:</span>{" "}
              {user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Connections;
