import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import OrderForm from "./OrderForm";

const OrderDialog = ({
  open,
  onClose,
  customers,
  products,
  onSubmit,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Create Order
      </DialogTitle>

      <DialogContent>
        <OrderForm
          customers={customers}
          products={products}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};

export default OrderDialog;