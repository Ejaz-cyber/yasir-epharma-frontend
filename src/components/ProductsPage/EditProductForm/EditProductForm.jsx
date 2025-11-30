// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-toastify";
import { editProduct } from "../../../redux/products/operations";
import { editProductSchema } from "../../../schemas/shemas";
import Modal from "../../Common/Modal/Modal";
import ButtonsModal from "../../Common/ButtonsModal/ButtonsModal";
import CategorySelect from "../AddProductForm/CategorySelect/CategorySelect";
import {
  Form,
  Input,
  TitleForm,
  InvisibleInput,
  ErrorText,
  FlexInputContainer,
} from "../AddProductForm/AddProductForm.styled";

const EditProductForm = ({ setIsEdit, product, setIsSubmitting }) => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(editProductSchema),
  });

  const [categoryValue, setCategoryValue] = useState(product.category || "");
  const [images, setImages] = useState(product.images || []); // existing + new images
  const [newImages, setNewImages] = useState([]); // only newly uploaded files
  const [isFeatured, setIsFeatured] = useState(product.isFeatured || false);
  const [isActive, setIsActive] = useState(product.isActive ?? true);

  useEffect(() => {
    if (categoryValue) setValue("category", categoryValue);
  }, [categoryValue, setValue]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages((prev) => [...prev, ...files]);
    // append placeholders for preview
    const filePreviews = files.map((file) => ({ url: URL.createObjectURL(file), isNew: true }));
    setImages((prev) => [...prev, ...filePreviews]);
  };

  const handleRemoveImage = (index) => {
    const img = images[index];
    // remove from images array
    setImages((prev) => prev.filter((_, i) => i !== index));
    // if it was a newly added file, remove from newImages too
    if (img.isNew) {
      setNewImages((prev) => prev.filter((_, i) => i !== newImages.findIndex(f => URL.createObjectURL(f) === img.url)));
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    const formData = new FormData();

    // Add editable fields
    Object.entries({
      ...data,
      isFeatured,
      isActive,
    }).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    // Append new images only
    newImages.forEach((file) => formData.append("images", file));

    await dispatch(editProduct({ id: product._id, data: formData }));

    setIsSubmitting(false);
    setIsEdit(false);
    toast.success("Product updated successfully");
  };

  return (
    <Modal fn={setIsEdit}>
      <TitleForm>Edit product</TitleForm>
      <Form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <FlexInputContainer>
          <label>
            <Input
              type="text"
              {...register("name")}
              defaultValue={product.name}
              placeholder="Product Name"
            />
            <ErrorText>{errors?.name?.message}</ErrorText>
          </label>

          <label>
            <CategorySelect
              categoryValue={categoryValue}
              setCategoryValue={setCategoryValue}
            />
            <ErrorText>{errors?.category?.message}</ErrorText>
            <InvisibleInput {...register("category")} type="text" />
          </label>
        </FlexInputContainer>

        <label>
          <Input
            type="text"
            {...register("description")}
            defaultValue={product.description}
            placeholder="Description (optional)"
          />
          <ErrorText>{errors?.description?.message}</ErrorText>
        </label>

        <FlexInputContainer>
          <label>
            <Input
              type="number"
              step="0.01"
              {...register("price")}
              defaultValue={product.price}
              placeholder="Price"
            />
            <ErrorText>{errors?.price?.message}</ErrorText>
          </label>

          <label>
            <Input
              type="number"
              step="1"
              {...register("discount")}
              defaultValue={product.discount}
              placeholder="Discount (%)"
            />
            <ErrorText>{errors?.discount?.message}</ErrorText>
          </label>
        </FlexInputContainer>

        <FlexInputContainer>
          <label>
            <Input
              type="number"
              {...register("stock")}
              defaultValue={product.stock}
              placeholder="Stock Quantity"
            />
            <ErrorText>{errors?.stock?.message}</ErrorText>
          </label>
        </FlexInputContainer>

        <label>
          Update Product Images (optional)
          <Input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
        </label>

        {/* Show preview with remove button */}
        <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap" }}>
          {images.map((img, index) => (
            <div key={index} style={{ position: "relative" }}>
              <img
                src={img.url || img}
                alt={`image ${index}`}
                width="80"
                height="80"
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                style={{
                  position: "absolute",
                  top: -5,
                  right: -5,
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Checkboxes */}
        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Featured
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Active
          </label>
        </div>

        <ButtonsModal title="Save" cancelAction={setIsEdit} />
      </Form>
    </Modal>
  );
};

export default EditProductForm;
