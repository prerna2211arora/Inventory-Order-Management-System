import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import CustomerForm from "./CustomerForm";

const CustomerDialog = ({
  open,
  onClose,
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
        Add Customer
      </DialogTitle>

      <DialogContent>
        <CustomerForm
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};

export default CustomerDialog;