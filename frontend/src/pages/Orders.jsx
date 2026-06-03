import { useState, useEffect } from "react";

import {
  Button,
  Snackbar,
  Typography,
} from "@mui/material";
import {
  createOrder,
  deleteOrder,
  getOrders,
} from "../services/orderService";

import { getProducts } from "../services/productService";

import { getCustomers } from "../services/customerService";
import OrderDialog from "../components/orders/OrderDialog";
import OrderTable from "../components/orders/OrderTable";
import OrderDetailsDialog from "../components/orders/OrderDetailsDialog";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedOrder, setSelectedOrder] =
    useState(null);

  const [detailsOpen, setDetailsOpen] =
    useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
  });

  const [customers, setCustomers] = useState(["Prerna Arora"]);

  const [products, setProducts] = useState([]);

  const fetchOrders = async () => {
  try {
    const response =
      await getOrders();

    setOrders(response.data);
  } catch (error) {
    console.error(error);
  }
};

const fetchProducts = async () => {
  try {
    const response =
      await getProducts();

    setProducts(response.data);
  } catch (error) {
    console.error(error);
  }
};

const fetchCustomers = async () => {
  try {
    const response =
      await getCustomers();

    setCustomers(response.data);
  } catch (error) {
    console.error(error);
  }
};
  useEffect(() => {
  fetchOrders();
  fetchProducts();
  fetchCustomers();
}, []);
  const handleCreateOrder = async (
  data
) => {
  try {
    const payload = {
      customer_id: Number(
        data.customerId
      ),

      items: [
        {
          product_id: Number(
            data.productId
          ),

          quantity: Number(
            data.quantity
          ),
        },
      ],
    };

    await createOrder(payload);

    fetchOrders();

    fetchProducts();

    setSnackbar({
      open: true,
      message:
        "Order Created Successfully",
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

  const handleDeleteOrder = async (
  id
) => {
  try {
    await deleteOrder(id);

    fetchOrders();

    setSnackbar({
      open: true,
      message:
        "Order Deleted Successfully",
    });
  } catch (error) {
    console.error(error);
  }
};

  const handleView = (order) => {
    setSelectedOrder(order);
    setDetailsOpen(true);
  };

  return (
    <>
      <Typography
        variant="h4"
        gutterBottom
      >
        Orders
      </Typography>

      <Button
        variant="contained"
        onClick={() => setOpen(true)}
      >
        Create Order
      </Button>

      <OrderTable
        orders={orders}
        onDelete={handleDeleteOrder}
        onView={handleView}
      />

      <OrderDialog
        open={open}
        onClose={() => setOpen(false)}
        customers={customers}
        products={products}
        onSubmit={handleCreateOrder}
      />

      <OrderDetailsDialog
        open={detailsOpen}
        onClose={() =>
          setDetailsOpen(false)
        }
        order={selectedOrder}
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

export default Orders;