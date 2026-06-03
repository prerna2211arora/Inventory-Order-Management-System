import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";

const OrderForm = ({
  customers,
  products,
  onSubmit,
}) => {
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      customerId: "",
      productId: "",
      quantity: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} mt={1}>
        <FormControl fullWidth error={!!errors.customerId}>
          <InputLabel>Customer</InputLabel>

          <Controller
            name="customerId"
            control={control}
            rules={{
              required: "Customer is required",
            }}
            render={({ field }) => (
              <Select {...field} label="Customer">
                {customers.map((customer) => (
                  <MenuItem
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.full_name}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth error={!!errors.productId}>
          <InputLabel>Product</InputLabel>

          <Controller
            name="productId"
            control={control}
            rules={{
              required: "Product is required",
            }}
            render={({ field }) => (
              <Select {...field} label="Product">
                {products.map((product) => (
                  <MenuItem
                    key={product.id}
                    value={product.id}
                  >
                    {product.name} (Stock:{" "}
                    {product.quantity})
                  </MenuItem>
                ))}
              </Select>
            )}
          />
        </FormControl>

        <TextField
          label="Quantity"
          type="number"
          {...register("quantity", {
            required: "Quantity is required",
            min: {
              value: 1,
              message:
                "Quantity must be greater than 0",
            },
          })}
          error={!!errors.quantity}
          helperText={errors.quantity?.message}
        />

        <Button
          type="submit"
          variant="contained"
        >
          Create Order
        </Button>
      </Stack>
    </form>
  );
};

export default OrderForm;