import React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

const Display = ({ value }) => {
  return (
    <Paper elevation={3} sx={{ padding: 2, marginBottom: 2, minHeight: 80 }}>
      <Typography
        variant="h3"
        component="div"
        align="right"
        sx={{ wordWrap: "break-word" }}
      >
        {value}
      </Typography>
      
    </Paper>
  );
};

export default Display;
