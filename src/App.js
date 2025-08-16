import React, { useState } from 'react';
import { evaluate } from 'mathjs';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');
  const [evaluated, setEvaluated] = useState(false);

  const handleClear = () => {
    setDisplay('0');
    setFormula('');
    setEvaluated(false);
  };

  const handleNumber = (e) => {
    const number = e.target.innerText;

    if (evaluated) {
      setDisplay(number);
      setFormula(number);
      setEvaluated(false);
      return;
    }

    if (display === '0' && number === '0') return; // Prevent multiple leading zeros

    if (/[+\-*/]/.test(display)) { // If last input was an operator, start a new number
      setDisplay(number);
    } else {
      setDisplay(display === '0' ? number : display + number);
    }
    
    setFormula(prev => prev + number);
  };

  const handleOperator = (e) => {
    const operator = e.target.innerText;
    
    if (evaluated) {
      setFormula(display + operator);
      setEvaluated(false);
    } else {
      const lastChar = formula.slice(-1);
      const secondLastChar = formula.slice(-2, -1);
      
      if (/[+\-*/]/.test(lastChar)) {
        if (operator === '-' && lastChar !== '-') {
          // Allow negative sign after another operator
          setFormula(formula + operator);
        } else {
          // Replace the last operator(s)
          if (/[+\-*/]/.test(secondLastChar)) {
            // Handles cases like "5 * - +" -> "5 + "
            setFormula(formula.slice(0, -2) + operator);
          } else {
            // Handles cases like "5 * +" -> "5 + "
            setFormula(formula.slice(0, -1) + operator);
          }
        }
      } else {
        setFormula(formula + operator);
      }
    }
    setDisplay(operator);
  };
  
  const handleDecimal = () => {
    if (evaluated) {
        setDisplay('0.');
        setFormula('0.');
        setEvaluated(false);
        return;
    }
    
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setFormula(formula + '.');
    }
  };

  const handleEquals = () => {
    try {
      let expression = formula;
      // Clean up any trailing operators before evaluation
      while (/[+\-*/]/.test(expression.slice(-1))) {
        expression = expression.slice(0, -1);
      }

      const result = evaluate(expression);
      setDisplay(result.toString());
      setFormula(result.toString());
      setEvaluated(true);
    } catch (error) {
      setDisplay('Error');
      setFormula('');
      setEvaluated(false);
    }
  };

  return (
    <div className="calculator-container">
      <div id="calculator">
        <div id="display-wrapper">
          <div id="formula-screen">{formula || '0'}</div>
          <div id="display">{display}</div>
        </div>
        <div id="buttons">
          <button id="clear" onClick={handleClear}>AC</button>
          <button id="divide" onClick={handleOperator}>/</button>
          <button id="multiply" onClick={handleOperator}>*</button>
          <button id="seven" onClick={handleNumber}>7</button>
          <button id="eight" onClick={handleNumber}>8</button>
          <button id="nine" onClick={handleNumber}>9</button>
          <button id="subtract" onClick={handleOperator}>-</button>
          <button id="four" onClick={handleNumber}>4</button>
          <button id="five" onClick={handleNumber}>5</button>
          <button id="six" onClick={handleNumber}>6</button>
          <button id="add" onClick={handleOperator}>+</button>
          <button id="one" onClick={handleNumber}>1</button>
          <button id="two" onClick={handleNumber}>2</button>
          <button id="three" onClick={handleNumber}>3</button>
          <button id="equals" onClick={handleEquals}>=</button>
          <button id="zero" onClick={handleNumber}>0</button>
          <button id="decimal" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
