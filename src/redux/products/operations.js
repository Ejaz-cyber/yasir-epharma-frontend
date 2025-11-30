// @ts-nocheck
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;

const setAuthHeader = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const getProducts = createAsyncThunk(
  "products/getAll",
  async (reqBody, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;
    const { page = 1, limit = 10 } = reqBody;
    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const res = await axios.get(
        `/api/admin/v1/products?page=${page}&limit=${limit}`
      );
      return res.data;
    } catch (error) {
      toast.error("ERROR, Connection error");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const getProductsByQuery = createAsyncThunk(
  "products/getByQuery",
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
        `/api/admin/v1/products?search=${query}&page=${page}&limit=${limit}`
      );
      return res.data;
    } catch (error) {
      toast.error("ERROR, No orders found");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const addProduct = createAsyncThunk(
  "products/add",
  async (data, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const res = await axios.post("/api/admin/v1/products/create", data);
      console.log("🚀 ~ data:", data);
      return res.data;
    } catch (error) {
      toast.error("ERROR, Unable to add product");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      await axios.delete(`/api/admin/v1/products/${id}`);
      return id;
    } catch (error) {
      toast.error("ERROR, Unable to delete product");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const editProduct = createAsyncThunk(
  "products/edit",
  async ({ data, id }, thunkAPI) => {
    const state = thunkAPI.getState();
    const persistedToken = state.auth.token;

    if (persistedToken === null) {
      return thunkAPI.rejectWithValue("Unable to fetch user");
    }

    try {
      setAuthHeader(persistedToken);
      const res = await axios.put(`/api/admin/v1/products/${id}`, data);
      return res.data;
    } catch (error) {
      toast.error("ERROR, Unable to edit product");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
