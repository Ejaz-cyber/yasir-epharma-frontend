// @ts-nocheck
import { createSlice } from "@reduxjs/toolkit";
import {
  getProducts,
  getProductsByQuery,
  addProduct,
  deleteProduct,
  editProduct,
} from "./operations";

const initialState = {
  products: [],
  categories: [],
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

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ---------------- GET ALL ----------------
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProducts.fulfilled, (state, { payload }) => {
        console.log("prod--------", payload);
        // if (state.pagination?.currentPage === 1) {
        //   state.products = payload?.data?.products;
        // } else {
        //   state.products = [...state.products, ...payload?.data?.products];
        // }
        state.products = payload?.data?.products;
        state.pagination = payload?.data?.pagination;
        state.categories = payload?.data?.categories || [];
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(getProducts.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // ---------------- GET BY QUERY ----------------
      .addCase(getProductsByQuery.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductsByQuery.fulfilled, (state, { payload }) => {
        console.log("🚀 ~ payload getProductsByQuery.fulfilled:", payload);
        state.products = payload?.data?.products;
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(getProductsByQuery.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // ---------------- ADD PRODUCT ----------------
      .addCase(addProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addProduct.fulfilled, (state, { payload }) => {
        console.log("🚀 ~ payload addProduct.fulfilled:", payload);

        const newProduct = payload?.data || null;
        if (newProduct) {
          state.products = [...state.products, newProduct];
        }
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(addProduct.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // ---------------- DELETE PRODUCT ----------------
      .addCase(deleteProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, { payload }) => {
        state.products = state.products.filter(
          (product) => product._id !== payload
        );
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(deleteProduct.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // ---------------- EDIT PRODUCT ----------------
      .addCase(editProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(editProduct.fulfilled, (state, { payload }) => {
        const updatedProduct = payload?.data || null;
        if (updatedProduct) {
          state.products = state.products.map((product) =>
            product._id === updatedProduct._id ? updatedProduct : product
          );
        }
        state.isLoading = false;
        state.isError = false;
      })
      .addCase(editProduct.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      });
  },
});

export const productsReducer = productsSlice.reducer;
