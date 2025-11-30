import { createSlice } from "@reduxjs/toolkit";
import { getOrders, getOrdersByQuery, updateOrderStatus } from "./operations";

const initialState = {
  orders: [],
  isLoading: false,
  isError: false,
  pagination: {
    currentPage: 1,
    limit: 20,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  },
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getOrders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrders.fulfilled, (state, { payload }) => {
        // if (state.pagination?.currentPage === 1) {
        //   state.orders = payload.orders;
        // } else {
        //   state.orders = [...state.orders, ...payload.orders];
        // }
        state.orders = payload.orders;
        state.pagination = payload.pagination;
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(getOrders.rejected, (state, _) => {
        state.isLoading = false;
        state.isError = true;
      })
      .addCase(getOrdersByQuery.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getOrdersByQuery.fulfilled, (state, { payload }) => {
        console.log("🚀 ~ payload", payload);
        // if (state.pagination?.currentPage === 1) {
        //   state.orders = payload.orders;
        // } else {
        //   state.orders = [...state.orders, ...payload.orders];
        // }
        state.orders = payload.orders;
        state.pagination = payload.pagination;
        state.isLoading = false;
        state.isError = false;

        console.log("🚀 ~ state", state);
      })
      .addCase(getOrdersByQuery.rejected, (state, _) => {
        state.isLoading = false;
        state.isError = true;
      })
      .addCase(updateOrderStatus.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateOrderStatus.fulfilled, (state, { payload }) => {
        const { data } = payload;
        const { _id: orderId, status } = data;
        state.orders = state.orders.map((order) =>
          order._id === orderId ? { ...order, status } : order
        );

        state.isLoading = false;
        state.isError = false;
      })
      .addCase(updateOrderStatus.rejected, (state, _) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export const ordersReducer = ordersSlice.reducer;
