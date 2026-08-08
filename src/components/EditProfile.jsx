import { useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import UserCard from "./UserCard";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import { getErrorMessage } from "../utils/getErrorMessage";

const EditProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName || "");
  const [lastName, setLastName] = useState(user.lastName || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl || "");
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    setSaving(true);
    try {
      const response = await axios.patch(
        `${BASE_URL}/profile/edit`,
        {
          firstName,
          lastName,
          photoUrl,
          about,
          gender,
          age: age === "" ? undefined : Number(age),
        },
        { withCredentials: true },
      );
      const updatedUser = response?.data?.data ?? response?.data;
      dispatch(addUser(updatedUser));
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Edit your profile
        </h1>
        <p className="mt-1 text-sm text-base-content/60">
          Changes preview live on the right.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <div className="animate-fade-up card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body gap-4 p-6 sm:p-8">
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                saveProfile();
              }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="form-control">
                  <label className="label pb-1" htmlFor="firstName">
                    <span className="label-text font-medium">First name</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    className="input input-bordered w-full"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="form-control">
                  <label className="label pb-1" htmlFor="lastName">
                    <span className="label-text font-medium">Last name</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    className="input input-bordered w-full"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label pb-1" htmlFor="photoUrl">
                  <span className="label-text font-medium">Photo URL</span>
                </label>
                <input
                  id="photoUrl"
                  type="url"
                  placeholder="https://…"
                  className="input input-bordered w-full"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="form-control">
                  <label className="label pb-1" htmlFor="age">
                    <span className="label-text font-medium">Age</span>
                  </label>
                  <input
                    id="age"
                    type="number"
                    min="18"
                    max="120"
                    className="input input-bordered w-full"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                <div className="form-control">
                  <label className="label pb-1" htmlFor="gender">
                    <span className="label-text font-medium">Gender</span>
                  </label>
                  <select
                    id="gender"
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
              </div>

              <div className="form-control">
                <label className="label pb-1" htmlFor="about">
                  <span className="label-text font-medium">About</span>
                </label>
                <textarea
                  id="about"
                  rows={3}
                  maxLength={250}
                  placeholder="Tell developers a bit about yourself…"
                  className="textarea textarea-bordered w-full resize-none"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
                <span className="mt-1 text-right text-xs text-base-content/50">
                  {about.length}/250
                </span>
              </div>

              {error && (
                <div role="alert" className="alert alert-error py-2 text-sm">
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={saving}
              >
                {saving && (
                  <span className="loading loading-spinner loading-sm" />
                )}
                Save profile
              </button>
            </form>
          </div>
        </div>

        <div className="flex justify-center lg:sticky lg:top-24">
          <UserCard
            user={{
              firstName,
              lastName,
              photoUrl,
              age,
              gender,
              about,
              // pass these along so the preview shows the tick too
              isPremium: user.isPremium,
              membershipType: user.membershipType,
            }}
            preview
          />
        </div>
      </div>

      {showToast && (
        <div className="toast toast-top toast-center z-50">
          <div className="alert alert-success">
            <span>Profile updated successfully.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
