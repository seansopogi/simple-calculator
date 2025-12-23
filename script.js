/* ===========================
   SIMPLE CALCULATOR - JAVASCRIPT
   =========================== */

// ==========================================
// CALCULATOR CLASS
// ==========================================

/**
 * Calculator class to handle all calculation logic
 * Manages operands, operators, and calculation history
 */
class Calculator {
  constructor(previousOperandElement, currentOperandElement, operationElement) {
    // DOM Elements for display
    this.previousOperandElement = previousOperandElement;
    this.currentOperandElement = currentOperandElement;
    this.operationElement = operationElement;

    // Calculator state
    this.clear();
  }

  /**
   * Clears all calculator values and resets display
   */
  clear() {
    this.currentOperand = '0';
    this.previousOperand = '';
    this.operation = null;
    this.updateDisplay();
  }

  /**
   * Deletes last digit from current operand
   */
  delete() {
    // Only delete if more than one character
    if (this.currentOperand.length === 1) {
      this.currentOperand = '0';
    } else {
      // Remove last character
      this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }
    this.updateDisplay();
  }

  /**
   * Adds a number or decimal point to current operand
   * @param {string} number - Number or decimal to add
   */
  appendNumber(number) {
    // Prevent multiple decimal points
    if (number === '.' && this.currentOperand.includes('.')) {
      return;
    }

    // Replace initial 0 when user starts typing
    if (this.currentOperand === '0' && number !== '.') {
      this.currentOperand = number.toString();
    } else {
      this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    this.updateDisplay();
  }

  /**
   * Sets the operation and moves current value to previous
   * @param {string} operation - Mathematical operation (+, -, ×, ÷)
   */
  chooseOperation(operation) {
    // If no current operand, don't set operation
    if (this.currentOperand === '') {
      return;
    }

    // If both operands exist, calculate first
    if (this.previousOperand !== '') {
      this.compute();
    }

    // Set operation and move current to previous
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '';
    this.updateDisplay();
  }

  /**
   * Performs the calculation between two operands
   * Supports: +, -, ×, ÷
   */
  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    // Don't compute if missing operands
    if (isNaN(prev) || isNaN(current)) {
      return;
    }

    // Perform calculation based on operation
    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '×':
        computation = prev * current;
        break;
      case '÷':
        // Prevent division by zero
        if (current === 0) {
          alert('Cannot divide by zero!');
          this.clear();
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }

    // Store calculation in history
    this.addToHistory(
      `${prev} ${this.operation} ${current}`,
      computation
    );

    // Reset for next calculation
    this.currentOperand = computation.toString();
    this.operation = null;
    this.previousOperand = '';
    this.updateDisplay();
  }

  /**
   * Calculates percentage of current operand
   */
  percentage() {
    const current = parseFloat(this.currentOperand);

    if (isNaN(current)) {
      return;
    }

    this.currentOperand = (current / 100).toString();
    this.updateDisplay();
  }

  /**
   * Updates the display elements with current values
   */
  updateDisplay() {
    this.currentOperandElement.innerText = this.formatNumber(this.currentOperand);

    if (this.operation != null) {
      this.previousOperandElement.innerText = this.formatNumber(this.previousOperand);
      this.operationElement.innerText = this.operation;
    } else {
      this.previousOperandElement.innerText = '';
      this.operationElement.innerText = '';
    }
  }

  /**
   * Formats number for display (adds commas for thousands)
   * @param {string|number} number - Number to format
   * @returns {string} - Formatted number
   */
  formatNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];

    let integerDisplay;
    if (isNaN(integerDigits)) {
      integerDisplay = '';
    } else {
      integerDisplay = integerDigits.toLocaleString('en', {
        maximumFractionDigits: 0
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  /**
   * Adds calculation to history
   * @param {string} expression - Mathematical expression
   * @param {number} result - Result of calculation
   */
  addToHistory(expression, result) {
    let history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];

    // Limit history to last 50 calculations
    if (history.length >= 50) {
      history.pop();
    }

    // Add new calculation to beginning of history
    history.unshift({
      expression: expression,
      result: this.formatNumber(result),
      timestamp: new Date().toLocaleTimeString()
    });

    localStorage.setItem('calculatorHistory', JSON.stringify(history));
  }

  /**
   * Clears all history
   */
  clearHistory() {
    localStorage.removeItem('calculatorHistory');
  }
}

// ==========================================
// DOM MANIPULATION FUNCTIONS
// ==========================================

/**
 * Updates the history display with recent calculations
 */
function updateHistoryDisplay() {
  const historyList = document.getElementById('historyList');
  const history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];

  // Clear current display
  historyList.innerHTML = '';

  // Display message if no history
  if (history.length === 0) {
    historyList.innerHTML = '<p class="empty-history">No calculations yet</p>';
    return;
  }

  // Create history items
  history.forEach((item, index) => {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.innerHTML = `
      <span class="history-expression">${item.expression}</span>
      <span class="history-result"> = ${item.result}</span>
    `;

    // Click on history item to use that result
    historyItem.addEventListener('click', () => {
      calculator.currentOperand = item.result.replace(/,/g, '');
      calculator.operation = null;
      calculator.previousOperand = '';
      calculator.updateDisplay();
    });

    historyList.appendChild(historyItem);
  });
}

// ==========================================
// INITIALIZATION
// ==========================================

// Create calculator instance
const calculator = new Calculator(
  document.getElementById('previousOperand'),
  document.getElementById('currentOperand'),
  document.getElementById('operation')
);

// ==========================================
// EVENT LISTENERS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Load history on page load
  updateHistoryDisplay();

  // Number buttons - append number to current operand
  document.querySelectorAll('[data-number]').forEach((button) => {
    button.addEventListener('click', () => {
      calculator.appendNumber(button.dataset.number);
    });
  });

  // Operator buttons - set operation
  document.querySelectorAll('[data-operation]').forEach((button) => {
    button.addEventListener('click', () => {
      calculator.chooseOperation(button.dataset.operation);
    });
  });

  // Function buttons - AC, DEL, %
  document.getElementById('clearBtn').addEventListener('click', () => {
    calculator.clear();
  });

  document.getElementById('deleteBtn').addEventListener('click', () => {
    calculator.delete();
  });

  document.getElementById('percentBtn').addEventListener('click', () => {
    calculator.percentage();
  });

  // Equals button - compute result
  document.getElementById('equalsBtn').addEventListener('click', () => {
    calculator.compute();
    updateHistoryDisplay();
  });

  // Clear history button
  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear calculation history?')) {
      calculator.clearHistory();
      updateHistoryDisplay();
    }
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    // Number keys and decimal
    if (e.key >= '0' && e.key <= '9') {
      calculator.appendNumber(e.key);
    } else if (e.key === '.') {
      calculator.appendNumber(e.key);
    }
    // Operations
    else if (e.key === '+') {
      e.preventDefault();
      calculator.chooseOperation('+');
    } else if (e.key === '-') {
      e.preventDefault();
      calculator.chooseOperation('-');
    } else if (e.key === '*') {
      e.preventDefault();
      calculator.chooseOperation('×');
    } else if (e.key === '/') {
      e.preventDefault();
      calculator.chooseOperation('÷');
    }
    // Equals
    else if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      calculator.compute();
      updateHistoryDisplay();
    }
    // Delete
    else if (e.key === 'Backspace') {
      calculator.delete();
    }
    // Clear
    else if (e.key === 'Escape') {
      calculator.clear();
    }
  });
});
