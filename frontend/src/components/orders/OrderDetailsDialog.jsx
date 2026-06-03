import {
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

const OrderDetailsDialog = ({
  open,
  onClose,
  order,
}) => {
  if (!order) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Order Details
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2}>
          <Typography>
            <strong>Order ID:</strong>{" "}
            {order.id}
          </Typography>

          <Divider />

          <Typography>
            <strong>Customer:</strong>{" "}
            {order.customer.full_name}
          </Typography>

          <Typography>
            <strong>Product:</strong>{" "}
            {order.product.name}
          </Typography>

          <Typography>
            <strong>Quantity:</strong>{" "}
            {order.quantity}
          </Typography>

          <Typography>
            <strong>Total Amount:</strong>{" "}
            ₹
            {order.totalAmount.toLocaleString()}
          </Typography>

          <Typography>
            <strong>Date:</strong>{" "}
            {order.createdAt}
          </Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDetailsDialog;