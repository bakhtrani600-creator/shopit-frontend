import { createSlice } from "@reduxjs/toolkit";

// ✅ SAFE LOCAL STORAGE LOAD (CART)
const cartItemsFromStorage = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

// ✅ SAFE LOCAL STORAGE LOAD (SHIPPING)
const shippingInfoFromStorage = localStorage.getItem("shippingInfo")
  ? JSON.parse(localStorage.getItem("shippingInfo"))
  : {};

// 🟢 INITIAL STATE
const initialState = {
  cartItems: cartItemsFromStorage,
  shippingInfo: shippingInfoFromStorage,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // 🛒 ADD TO CART
    addToCart: (state, action) => {
      const item = action.payload;

      const existItem = state.cartItems.find(
        (x) => x.productId === item.productId
      );

      if (existItem) {
        existItem.quantity = Math.min(
          existItem.quantity + item.quantity,
          item.stock
        );
      } else {
        state.cartItems.push(item);
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    // 🔄 UPDATE QUANTITY
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;

      const item = state.cartItems.find(
        (x) => x.productId === productId
      );

      if (item) {
        item.quantity = Math.max(
          1,
          Math.min(quantity, item.stock)
        );
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    // ❌ REMOVE ITEM
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (x) => x.productId !== action.payload
      );

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    // 🧹 CLEAR CART
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },

    // 🚚 SAVE SHIPPING INFO (FIXED PLACE)
    saveShippingInfo: (state, action) => {
      state.shippingInfo = action.payload;

      localStorage.setItem(
        "shippingInfo",
        JSON.stringify(action.payload)
      );
    },
  },
});

// 📤 EXPORT ACTIONS
export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  saveShippingInfo,
} = cartSlice.actions;

// 📦 EXPORT REDUCER
export default cartSlice.reducer;