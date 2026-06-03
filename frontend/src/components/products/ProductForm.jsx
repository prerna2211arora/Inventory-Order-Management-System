import { Button, Stack, TextField } from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

const ProductForm = ({ product, onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({
        name: "",
        sku: "",
        price: "",
        quantity: "",
      });
    }
  }, [product, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} mt={1}>
        <TextField
          label="Product Name"
          fullWidth
          {...register("name", {
            required: "Product name is required",
          })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          label="SKU"
          fullWidth
          {...register("sku", {
            required: "SKU is required",
          })}
          error={!!errors.sku}
          helperText={errors.sku?.message}
        />

        <TextField
          label="Price"
          type="number"
          fullWidth
          {...register("price", {
            required: "Price is required",
            min: {
              value: 1,
              message: "Price must be greater than 0",
            },
          })}
          error={!!errors.price}
          helperText={errors.price?.message}
        />

        <TextField
          label="Quantity"
          type="number"
          fullWidth
          {...register("quantity", {
            required: "Quantity is required",
            min: {
              value: 0,
              message: "Quantity cannot be negative",
            },
          })}
          error={!!errors.quantity}
          helperText={errors.quantity?.message}
        />

        <Button
          variant="contained"
          type="submit"
        >
          {product ? "Update Product" : "Add Product"}
        </Button>
      </Stack>
    </form>
  );
};

export default ProductForm;