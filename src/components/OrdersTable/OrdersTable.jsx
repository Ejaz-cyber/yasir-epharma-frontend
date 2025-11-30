// @ts-nocheck
import React, { useState } from "react";
import { useOrders } from "../../hooks/useOrders";
import OrderItem from "./OrderItem/OrderItem";
import { TH } from "../Dashboard/RecentCustomers/RecentCustomers.styled";
import { PageBtn, Pagination, Table } from "./OrdersTable.styled";
import { useDispatch, useSelector } from "react-redux";
import { useProducts } from "../../hooks/useProducts";
import Loader from "../Common/Loader/Loader";
import "../../index.css";
import { getOrders } from "../../redux/orders/operations";

const OrdersTable = () => {
  const { isLoading, orders, pagination } = useOrders();
  const dispatch = useDispatch();

  const handlePageChange = (newPage) => {
    if (newPage !== pagination.currentPage) {
      dispatch(getOrders({ page: newPage, limit: 20 }));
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
        <caption>All orders</caption>
        <thead>
          <tr>
            <TH>Customer Name</TH>
            <TH>Products</TH>
            <TH>Address</TH>
            <TH>Order date time</TH>
            <TH>Price</TH>
            <TH>Status</TH>
            <TH>Contact</TH>
          </tr>
        </thead>
        <tbody>
          {orders?.map((order) => (
            <OrderItem key={order._id} order={order} />
          ))}
        </tbody>
      </Table>
      <Pagination>
        {Array.from({ length: pagination?.totalPages }, (_, i) => (
          <PageBtn
            key={i}
            isActive={pagination?.currentPage === i + 1}
            onClick={() => handlePageChange(i + 1)}
          ></PageBtn>
        ))}
      </Pagination>
    </section>
  );
};

export default OrdersTable;
