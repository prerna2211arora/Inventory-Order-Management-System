import {
  Button,
  Stack,
  TextField,
} from "@mui/material";

import { useForm } from "react-hook-form";

const CustomerForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} mt={1}>
        <TextField
          label="Full Name"
          {...register("full_name", {
            required: "Name is required",
          })}
          error={!!errors.full_name}
          helperText={errors.full_name?.message}
        />

        <TextField
          label="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value:
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message:
                "Enter a valid email",
            },
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Phone Number"
          {...register("phone", {
            required:
              "Phone number is required",
            minLength: {
              value: 10,
              message:
                "Phone must be at least 10 digits",
            },
          })}
          error={!!errors.phone}
          helperText={errors.phone?.message}
        />

        <Button
          type="submit"
          variant="contained"
        >
          Add Customer
        </Button>
      </Stack>
    </form>
  );
};

export default CustomerForm;