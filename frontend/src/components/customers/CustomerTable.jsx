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

const CustomerTable = ({
  customers,
  onDelete,
}) => {
  if (!customers.length) {
    return (
      <Typography mt={3}>
        No customers found.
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
              Full Name
            </TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell align="center">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell>
                {customer.full_name}
              </TableCell>

              <TableCell>
                {customer.email}
              </TableCell>

              <TableCell>
                {customer.phone}
              </TableCell>

              <TableCell align="center">
                <IconButton
                  color="error"
                  onClick={() =>
                    onDelete(customer.id)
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

export default CustomerTable;