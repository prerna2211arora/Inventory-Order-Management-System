import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditOffIcon from "@mui/icons-material/EditOff";

const ProductTable = ({
  products,
  onEdit,
  onDelete,
}) => {
  if (!products.length) {
    return (
      <Typography mt={3}>
        No products found.
      </Typography>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{ mt: 3 }}
    >
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>SKU</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                {product.name}
              </TableCell>

              <TableCell>
                {product.sku}
              </TableCell>

              <TableCell>
                ₹{product.price}
              </TableCell>

              <TableCell>
                {product.quantity}
              </TableCell>

              <TableCell align="center">
                <IconButton
                  color="primary"
                  onClick={() =>
                    onEdit(product)
                  }
                >
                  <EditOffIcon />
                </IconButton>

                <IconButton
                  color="error"
                  onClick={() =>
                    onDelete(product.id)
                  }
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;