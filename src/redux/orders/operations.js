// @ts-nocheck
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;

const setAuthHeader = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const getOrders = createAsyncThunk(
  "orders/getAll",
  async (reqBody, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const { page = 1, limit = 10 } = reqBody;
      const res = await axios.get(
        `/api/admin/v1/orders/get-all?page=${page}&limit=${limit}`
      );
      console.log("get all orders", res);
      return res.data.data;
    } catch (error) {
      toast.error("ERROR, Connection error");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getOrdersByQuery = createAsyncThunk(
  "orders/getByQuery",
  async (reqBody, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;
    const { query, page = 1, limit = 10 } = reqBody;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const res = await axios.get(
        `/api/admin/v1/orders/get-all?search=${query}&page=${page}&limit=${limit}`
      );
      return res.data.data;
    } catch (error) {
      toast.error("ERROR, No orders found");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async (payload, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const res = await axios.patch(
        `/api/admin/v1/orders/${payload.orderId}`,
        payload
      );
      return res.data;
    } catch (error) {
      toast.error("ERROR, Connection error");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
