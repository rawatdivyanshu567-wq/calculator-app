import React from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

const ButtonPad = ({
  onNumberClick,
  onOperatorClick,
  onEquals,
  onClear,
  onDelete,
  onDecimal,
}) => {
  return (
    <Grid container spacing={1}>
      {/* Row 1: AC, DEL, ÷, × */}
      <Grid item xs={3}>
        <Button variant="contained" color="error" fullWidth onClick={onClear}>
          AC
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          color="warning"
          fullWidth
          onClick={onDelete}
        >
          DEL
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => onOperatorClick("÷")}
        >
          ÷
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => onOperatorClick("×")}
        >
          ×
        </Button>
      </Grid>

      {/* Row 2: 7, 8, 9, - */}
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("7")}
        >
          7
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("8")}
        >
          8
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("9")}
        >
          9
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => onOperatorClick("-")}
        >
          -
        </Button>
      </Grid>

      {/* Row 3: 4, 5, 6, + */}
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("4")}
        >
          4
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("5")}
        >
          5
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("6")}
        >
          6
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="outlined"
          fullWidth
          onClick={() => onOperatorClick("+")}
        >
          +
        </Button>
      </Grid>

      {/* Row 4: 1, 2, 3, = */}
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("1")}
        >
          1
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("2")}
        >
          2
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("3")}
        >
          3
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button
          variant="contained"
          color="success"
          fullWidth
          onClick={onEquals}
        >
          =
        </Button>
      </Grid>

      {/* Row 5: 0, . */}
      <Grid item xs={6}>
        <Button
          variant="contained"
          fullWidth
          onClick={() => onNumberClick("0")}
        >
          0
        </Button>
      </Grid>
      <Grid item xs={3}>
        <Button variant="contained" fullWidth onClick={onDecimal}>
          .
        </Button>
      </Grid>
      <Grid item xs={3}>
      </Grid>
    </Grid>
  );
};

export default ButtonPad;
