import axios from "axios";
import { appStore } from "./appStore";
import { removeUser } from "./userSlice";
import { PUBLIC_PATHS } from "./constants";

export const setupInterceptors = () => {
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        appStore.dispatch(removeUser());
        // on a public page the 401 just means "not logged in", which is fine there.
        // Body's session check on the homepage hits this for every new visitor.
        // anywhere else, back to the homepage, they can hit log in from there
        if (!PUBLIC_PATHS.includes(window.location.pathname)) {
          window.location.assign("/");
        }
      }
      return Promise.reject(error);
    },
  );
};
