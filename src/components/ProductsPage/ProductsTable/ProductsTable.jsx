// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useProducts } from "../../../hooks/useProducts";
import ProductItem from "./ProductItem/ProductItem";
import {
  Table,
  PageBtn,
  Pagination,
} from "../../OrdersTable/OrdersTable.styled";
import { TH } from "../../Dashboard/RecentCustomers/RecentCustomers.styled";
import { useDispatch } from "react-redux";
import { getProducts } from "../../../redux/products/operations";
import Loader from "../../Common/Loader/Loader";

const ProductsTable = () => {
  const { products, pagination, isLoading } = useProducts();
  const dispatch = useDispatch();

  const handlePageChange = (newPage) => {
    if (newPage !== pagination.currentPage) {
      dispatch(getProducts({ page: newPage, limit: 10 }));
    }
  };

  if (isLoading) {
    return (
      <div className="loader-wrapper">
        <Loader />
      </div>
    );
  }

  return (
    <section>
      <Table>
        <caption>All products</caption>
        <thead>
          <tr>
            <TH>Image</TH>
            <TH>Name</TH>
            <TH>Description</TH>
            <TH>Category</TH>
            <TH>Stock</TH>
            <TH>Price</TH>
            <TH>Discount</TH>
            <TH>Featured</TH>
            <TH>Active</TH>
            <TH>Action</TH>
          </tr>
        </thead>
        <tbody>
          {products?.map((product) => (
            <ProductItem key={product._id} product={product} />
          ))}
        </tbody>
      </Table>
      <Pagination>
        {Array.from({ length: pagination?.totalPages }, (_, i) => (
          <PageBtn
            key={i}
            isActive={pagination?.page === i + 1}
            onClick={() => handlePageChange(i + 1)}
          ></PageBtn>
        ))}
      </Pagination>
    </section>
  );
};

export default ProductsTable;
