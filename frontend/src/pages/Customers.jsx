import { useState, useEffect } from "react";

import { Button, Snackbar, Typography } from "@mui/material";
import {
  createCustomer,
  deleteCustomer,
  getCustomers,
} from "../services/customerService";
import CustomerDialog from "../components/customers/CustomerDialog";
import CustomerTable from "../components/customers/CustomerTable";

const Customers = () => {
  const [customers, setCustomers] = useState([]);

  const [open, setOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
  });
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await getCustomers();

      setCustomers(response.data);
    } catch (error) {
      console.error(error);
    }
  };
 const handleCreateCustomer = async (
  data
) => {
  try {
    await createCustomer(data);

    fetchCustomers();

    setSnackbar({
      open: true,
      message:
        "Customer Created Successfully",
    });

    setOpen(false);
  } catch (error) {
    setSnackbar({
      open: true,
      message:
        error.response?.data?.detail ||
        "Something went wrong",
    });
  }
};

const handleDeleteCustomer = async (
  id
) => {
  try {
    await deleteCustomer(id);

    fetchCustomers();

    setSnackbar({
      open: true,
      message:
        "Customer Deleted Successfully",
    });
  } catch (error) {
    console.error(error);
  }
};

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Customers
      </Typography>

      <Button variant="contained" onClick={() => setOpen(true)}>
        Add Customer
      </Button>

      <CustomerTable customers={customers} onDelete={handleDeleteCustomer} />

      <CustomerDialog
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleCreateCustomer}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        message={snackbar.message}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
      />
    </>
  );
};

export default Customers;
