import { configureStore } from "@reduxjs/toolkit";

// RTK Query APIs
import { productsApi } from "./api/productsApi";
import { authApi } from "./authApi";
import { userApi } from "./userApi";
import { orderApi } from "./api/orderApi";

// Slices
import userReducer from "./features/userSlice";
import cartReducer from "./features/CartSlice";
import authReducer from "./features/authSlice";

const store = configureStore({
  reducer: {
    // RTK Query reducers
    [productsApi.reducerPath]: productsApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,

    // Redux slices
    user: userReducer,
    cart: cartReducer,
    auth: authReducer, // ✅ AUTH STATE (USED IN PROTECTED ROUTE)
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // OK for RTK Query
    }).concat(
      productsApi.middleware,
      authApi.middleware,
      userApi.middleware,
      orderApi.middleware
    ),

  devTools: process.env.NODE_ENV !== "production",
});

export default store;