// @ts-nocheck
import React, { useState } from "react";
import { useProducts } from "../../../../hooks/useProducts";
import Loader from "../../../Common/Loader/Loader";
import Buttons from "../../Buttons/Buttons";
import EditProductForm from "../../EditProductForm/EditProductForm";
import { ColumnContent } from "../../../OrdersTable/OrderItem/OrderItem.styled";

const ProductItem = ({ product }) => {
  const { name, images, description, category, price, discount, stock, _id, isFeatured, isActive } = product;
  const [isEdit, setIsEdit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { productsLoading } = useProducts();

  // Show loader only once for the entire row
  const isLoading = productsLoading && isSubmitting;

  if (isLoading) {
    return (
      <tr>
        <td colSpan={10} style={{ textAlign: "center", padding: "20px" }}>
          <Loader />
        </td>
      </tr>
    );
  }

  return (
    <>
      {isEdit && (
        <EditProductForm
          setIsEdit={setIsEdit}
          product={product}
          setIsSubmitting={setIsSubmitting}
        />
      )}
      <tr>
        <ColumnContent>
          {images?.map((image, idx) => (
            <img
              key={idx}
              src={image?.url}
              alt={product?.name || "Product"}
              width={60}
              height={60}
            />
          ))}
        </ColumnContent>
        <ColumnContent>
          <p>{name}</p>
        </ColumnContent>
        <ColumnContent>
          <span>{description}</span>
        </ColumnContent>
        <ColumnContent>
          <p>{category}</p>
        </ColumnContent>
        <ColumnContent>
          <span>{stock}</span>
        </ColumnContent>
        <ColumnContent>
          <span>{price}</span>
        </ColumnContent>
        <ColumnContent>
          <span>{discount}</span>
        </ColumnContent>
        <ColumnContent>
          <span>{isActive ? "Yes" : "No"}</span>
        </ColumnContent>
        <ColumnContent>
          <span>{isFeatured ? "Yes" : "No"}</span>
        </ColumnContent>
        <ColumnContent>
          <Buttons id={_id} setIsEdit={setIsEdit} setIsSubmitting={setIsSubmitting} />
        </ColumnContent>
      </tr>
    </>
  );
};

export default ProductItem;
