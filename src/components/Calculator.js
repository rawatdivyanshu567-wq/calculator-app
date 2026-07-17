import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import Display from "./Display";
import ButtonPad from "./ButtonPad";

const Calculator = () => {
  // State
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState("");
  const [operation, setOperation] = useState("");
  const [overwrite, setOverwrite] = useState(false);

  // Handle number button click
  const handleNumber = (number) => {
    if (overwrite) {
      setCurrentValue(String(number));
      setOverwrite(false);
      return;
    }

    if (currentValue === "0") {
      setCurrentValue(String(number));
    } else {
      setCurrentValue(currentValue + number);
    }
  };

  // Handle decimal point
  const handleDecimal = () => {
    if (overwrite) {
      setCurrentValue("0.");
      setOverwrite(false);
      return;
    }

    if (!currentValue.includes(".")) {
      setCurrentValue(currentValue + ".");
    }
  };

  // Handle operation button click
  const handleOperator = (nextOperation) => {
    if (previousValue && operation && !overwrite) {
      const result = calculate();
      setPreviousValue(result);
      setCurrentValue(result);
    } else {
      setPreviousValue(currentValue);
    }

    setOperation(nextOperation);
    setOverwrite(true);
  };

  // Calculate result
  const calculate = () => {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(current)) {
      return currentValue;
    }

    let result = 0;

    switch (operation) {
      case "+":
        result = prev + current;
        break;
      case "-":
        result = prev - current;
        break;
      case "×":
        result = prev * current;
        break;
      case "÷":
        if (current === 0) {
          return "Error";
        }
        result = prev / current;
        break;
      default:
        return currentValue;
    }

    return String(Math.round(result * 1000000000) / 1000000000);
  };

  // Handle equals
  const handleEquals = () => {
    if (operation && previousValue) {
      const result = calculate();
      setCurrentValue(result);
      setPreviousValue("");
      setOperation("");
      setOverwrite(true);
    }
  };

  // Handle clear (AC)
  const handleClear = () => {
    setCurrentValue("0");
    setPreviousValue("");
    setOperation("");
    setOverwrite(false);
  };

  // Handle delete (DEL)
  const handleDelete = () => {
    if (currentValue.length === 1) {
      setCurrentValue("0");
    } else {
      setCurrentValue(currentValue.slice(0, -1));
    }
  };

  return (
    <Paper elevation={3} sx={{ padding: 2 }}>
      <Display value={currentValue} />
      <ButtonPad
        onNumberClick={handleNumber}
        onOperatorClick={handleOperator}
        onEquals={handleEquals}
        onClear={handleClear}
        onDelete={handleDelete}
        onDecimal={handleDecimal}
      />
    </Paper>
  );
};

export default Calculator;
