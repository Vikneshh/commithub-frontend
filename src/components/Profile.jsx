import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";
import Spinner from "./Spinner";

const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) return <Spinner label="Loading your profile…" />;

  return <EditProfile user={user} />;
};

export default Profile;
