// @ts-nocheck
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { yupResolver } from "@hookform/resolvers/yup";
import { addProductSchema } from "../../../schemas/shemas";
import { addProduct } from "../../../redux/products/operations";
import Modal from "../../Common/Modal/Modal";
import ButtonsModal from "../../Common/ButtonsModal/ButtonsModal";
import CategorySelect from "./CategorySelect/CategorySelect";
import {
  Form,
  Input,
  TitleForm,
  InvisibleInput,
  ErrorText,
  FlexInputContainer,
} from "./AddProductForm.styled";

const AddProductForm = ({ setShowModal }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addProductSchema),
  });

  const [categoryValue, setCategoryValue] = useState(null);
  const [selectedImages, setSelectedImages] = useState([]);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (categoryValue) setValue("category", categoryValue);
  }, [categoryValue, setValue]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  const onSubmit = (data) => {
    const formData = new FormData();
    console.log("🚀 ~ onSubmit ~ data:", data)
    
    
    // Add regular text/number/boolean fields
    Object.entries({
      ...data,
      isFeatured,
      isActive,
    }).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    
    // Add images
    selectedImages.forEach((file) => formData.append("images", file));
    
    console.log("🚀 ~ onSubmit ~ formData:", )
    for (const [key, value] of formData.entries()) {
  console.log(key, value);
}
    dispatch(addProduct(formData));
    setShowModal(false);
    toast.success("Product added successfully");
  };

  return (
    <Modal fn={setShowModal}>
      <TitleForm>Add a new product</TitleForm>
      <Form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
        <FlexInputContainer>
          <label>
            <Input
              type="text"
              {...register("name")}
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
              placeholder="Price"
            />
            <ErrorText>{errors?.price?.message}</ErrorText>
          </label>

          <label>
            <Input
              type="number"
              step="1"
              {...register("discount")}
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
              placeholder="Stock Quantity"
            />
            <ErrorText>{errors?.stock?.message}</ErrorText>
          </label>
        </FlexInputContainer>

        <label>
          Product Images (at least 1)
          <Input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          {errors?.images && (
            <ErrorText>{errors?.images?.message}</ErrorText>
          )}
        </label>

        {selectedImages.length > 0 && (
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            {selectedImages.map((file, index) => (
              <img
                key={index}
                src={URL.createObjectURL(file)}
                alt={`preview ${index}`}
                width="80"
                height="80"
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            ))}
          </div>
        )}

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

        <ButtonsModal title="Add" cancelAction={setShowModal} />
      </Form>
    </Modal>
  );
};

export default AddProductForm;
