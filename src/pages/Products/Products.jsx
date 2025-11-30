// @ts-nocheck
import React, { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import {
  getProducts,
  getProductsByQuery,
} from "../../redux/products/operations";
import { getSuppliers } from "../../redux/suppliers/operations";
import { PageContainer } from "../../components/Common/PageContainer";
import FilterBar from "../../components/FilterBar/FilterBar";
import AddProduct from "../../components/ProductsPage/AddProduct/AddProduct";
import ProductsTable from "../../components/ProductsPage/ProductsTable/ProductsTable";
import { FlexContainer } from "../Suppliers/Suppliers.styled";

const Products = () => {
  const dispatch = useDispatch();

  const effectRan = useRef(false);

  useEffect(() => {
    if (!effectRan.current) {
      dispatch(getProducts({ page: 1, limit: 20 }));
      effectRan.current = true;
    }
  }, [dispatch]);

  return (
    <PageContainer>
      <FlexContainer>
        <FilterBar
          fn={() => dispatch(getProducts({ page: 1, limit: 20 }))}
          fnQuery={(query) =>
            dispatch(getProductsByQuery({ query, page: 1, limit: 20 }))
          }
          placeholder="Product Name"
        />
        <AddProduct />
      </FlexContainer>
      <ProductsTable />
    </PageContainer>
  );
};

export default Products;
