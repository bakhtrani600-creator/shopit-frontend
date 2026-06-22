import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useGetMeQuery } from "./redux/userApi";
import { setOnlyUser } from "./redux/features/userSlice";

const AuthLoader = ({ children }) => {
  const dispatch = useDispatch();

  const { data, isSuccess } = useGetMeQuery();

  useEffect(() => {
    if (isSuccess && data?.user) {
      dispatch(setOnlyUser(data.user)); // ✅ FIXED
    }
  }, [isSuccess, data, dispatch]);

  return children;
};

export default AuthLoader;