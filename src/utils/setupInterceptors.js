import axios from "axios";
import { appStore } from "./appStore";
import { removeUser } from "./userSlice";

export const setupInterceptors = () => {
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        appStore.dispatch(removeUser());
        if (window.location.pathname !== "/login") {
          window.location.assign("/login");
        }
      }
      return Promise.reject(error);
    },
  );
};
