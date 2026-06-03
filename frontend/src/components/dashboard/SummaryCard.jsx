import { Card, CardContent, Typography } from "@mui/material";

const SummaryCard = ({ title, value }) => {
  return (
    <Card elevation={2}>
      <CardContent>
        <Typography
          color="text.secondary"
          gutterBottom
        >
          {title}
        </Typography>

        <Typography variant="h4">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;