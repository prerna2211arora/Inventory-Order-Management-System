import { Grid, Typography } from "@mui/material";

import SummaryCard from "../components/dashboard/SummaryCard";
import LowStockTable from "../components/dashboard/LowStockTable";

const Dashboard = () => {
  const stats = {
    totalProducts: 5,
    totalCustomers: 4,
    totalOrders: 4,
    lowStockProducts: 3,
  };

  const lowStockItems = [
    {
      id: 1,
      name: "Mouse",
      sku: "M101",
      quantity: 2,
    },
    {
      id: 2,
      name: "Keyboard",
      sku: "K102",
      quantity: 1,
    },
    {
      id: 3,
      name: "Monitor",
      sku: "M103",
      quantity: 4,
    },
  ];

  return (
    <>
      <Typography
        variant="h4"
        gutterBottom
      >
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Products"
            value={stats.totalProducts}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Customers"
            value={stats.totalCustomers}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Orders"
            value={stats.totalOrders}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <SummaryCard
            title="Low Stock"
            value={stats.lowStockProducts}
          />
        </Grid>
      </Grid>

      <LowStockTable products={lowStockItems} />
    </>
  );
};

export default Dashboard;