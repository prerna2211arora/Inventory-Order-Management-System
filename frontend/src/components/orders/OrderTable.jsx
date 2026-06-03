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
import VisibilityIcon from "@mui/icons-material/Visibility";

const OrderTable = ({
  orders,
  onDelete,
  onView,
}) => {
  if (!orders.length) {
    return (
      <Typography mt={3}>
        No orders found.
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
            <TableCell>
              Order ID
            </TableCell>

            <TableCell>
              Customer
            </TableCell>

            <TableCell>
              Product
            </TableCell>

            <TableCell>
              Quantity
            </TableCell>

            <TableCell>
              Amount
            </TableCell>

            <TableCell>Date</TableCell>

            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                {order.id}
              </TableCell>

              <TableCell>
                {order.customer.full_name}
              </TableCell>

              <TableCell>
                {order.items[0]?.product?.name}
              </TableCell>

              <TableCell>
                {order.items[0]?.quantity}
              </TableCell>

              <TableCell>
                ₹
                {order.total_amount.toLocaleString()}
              </TableCell>

              <TableCell>
                {order.createdAt}
              </TableCell>

              <TableCell align="center">
                <IconButton
                  color="primary"
                  onClick={() =>
                    onView(order)
                  }
                >
                  <VisibilityIcon />
                </IconButton>

                <IconButton
                  color="error"
                  onClick={() =>
                    onDelete(order.id)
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

export default OrderTable;