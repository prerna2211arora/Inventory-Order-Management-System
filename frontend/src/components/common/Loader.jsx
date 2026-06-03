import {
  CircularProgress,
  Box,
} from "@mui/material";

const Loader = () => (
  <Box textAlign="center" mt={5}>
    <CircularProgress />
  </Box>
);

export default Loader;