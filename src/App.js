import React from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Calculator from "./components/Calculator";
import "./App.css";

function App() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ marginTop: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Simple Calculator
        </Typography>
        <Calculator />
      </Box>
    </Container>
  );
}

export default App;
