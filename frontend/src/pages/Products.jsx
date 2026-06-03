import { useState, useEffect } from "react";

import { Button, Snackbar, Typography } from "@mui/material";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/productService";
import ProductDialog from "../components/products/ProductDialog";
import ProductTable from "../components/products/ProductTable";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
  });

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      setProducts(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleUpdateProduct = async (
  id,
  data
) => {
  try {
    await updateProduct(id, data);

    fetchProducts();

    setSnackbar({
      open: true,
      message:
        "Product Updated Successfully",
    });
  } catch (error) {
    setSnackbar({
      open: true,
      message:
        error.response?.data?.detail ||
        "Something went wrong",
    });
  }
};

  const handleOpenAdd = () => {
    setSelectedProduct(null);
    setOpen(true);
  };

 const handleSubmit = async (data) => {
  try {

    if (selectedProduct) {

      await updateProduct(
        selectedProduct.id,
        data
      );

      setSnackbar({
        open: true,
        message: "Product Updated Successfully",
      });

    } else {

      await createProduct(data);

      setSnackbar({
        open: true,
        message: "Product Added Successfully",
      });
    }

    fetchProducts();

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

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleDeleteProduct = async (
  id
) => {
  try {
    await deleteProduct(id);

    fetchProducts();

    setSnackbar({
      open: true,
      message:
        "Product Deleted Successfully",
    });
  } catch (error) {
    console.error(error);
  }
};
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      <Button variant="contained" onClick={handleOpenAdd}>
        Add Product
      </Button>

      <ProductTable
        products={products}
        onEdit={handleEdit}
        onUpdate={handleUpdateProduct}
        onDelete={handleDeleteProduct}
      />

      <ProductDialog
        open={open}
        onClose={() => setOpen(false)}
        product={selectedProduct}
        onSubmit={handleSubmit}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
        message={snackbar.message}
      />
    </>
  );
};

export default Products;
