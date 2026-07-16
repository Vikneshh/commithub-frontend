import React, { useState } from "react";
import UserCard from "./UserCard";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import axios from "axios";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [gender, setGender] = useState(user.gender || "");
  const [age, setAge] = useState(user.age || "");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    try {
      const response = await axios.patch(
        `${BASE_URL}/profile/edit`,
        { firstName, lastName, photoUrl, gender, age },
        { withCredentials: true },
      );
      dispatch(addUser(response?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <>
      <div className="flex justify-center mx-3">
        <div className=" bg-base-200 flex items-center justify-center px-4">
          <div className="card w-full max-w-sm bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="text-2xl font-bold text-center mb-2">Login</h2>
              <p className="text-sm text-center text-gray-500 mb-4">
                Enter your credentials to continue
              </p>

              <form className="space-y-4">
                <div>
                  <label className="label mb-3">
                    <span className="label-text">First Name</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label mb-3">
                    <span className="label-text">Last Name</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label mb-3">
                    <span className="label-text">Photo URL</span>
                  </label>
                  <input
                    type="url"
                    className="input input-bordered w-full"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label mb-3">
                    <span className="label-text">Age</span>
                  </label>
                  <input
                    type="url"
                    className="input input-bordered w-full"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label mb-3">
                    <span className="label-text">Gender</span>
                  </label>
                  <select
                    className="select select-bordered w-full"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    <option value="" disabled>
                      Select gender
                    </option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                {error && <p>{error}</p>}
                <button
                  type="button"
                  className="btn btn-primary w-full mt-2"
                  onClick={saveProfile}
                >
                  Save User Profile
                </button>
              </form>
            </div>
          </div>
        </div>
        <UserCard user={{ firstName, lastName, photoUrl, gender, age }} />
      </div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile Updated Successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
