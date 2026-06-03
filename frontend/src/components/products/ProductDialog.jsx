import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import ProductForm from "./ProductForm";

const ProductDialog = ({
  open,
  onClose,
  product,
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
        {product ? "Edit Product" : "Add Product"}
      </DialogTitle>

      <DialogContent>
        <ProductForm
          product={product}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ProductDialog;