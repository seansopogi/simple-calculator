# 🧮 Simple Calculator

A fully functional calculator application built with vanilla HTML, CSS, and JavaScript. Features a clean interface, calculation history, keyboard support, and responsive design.

## ✨ Features

- **Basic Operations**: Addition, subtraction, multiplication, and division
- **Advanced Functions**: Percentage calculations and decimal support
- **Calculation History**: Track your recent calculations with timestamps
- **Keyboard Support**: Use your keyboard for faster input
- **Responsive Design**: Works perfectly on all device sizes
- **History Persistence**: Calculations saved using localStorage
- **Visual Feedback**: Button animations and state indicators
- **Error Prevention**: Division by zero protection
- **Clean Interface**: Intuitive layout with color-coded buttons

## 📋 Project Structure

```
calculator/
├── index.html      # Calculator interface
├── style.css       # Styling and responsive layout
└── script.js       # Calculator logic and functionality
```

## 🔢 Functionality

### Basic Operations
- **Add (+)**: Sum two numbers
- **Subtract (−)**: Find the difference between numbers
- **Multiply (×)**: Calculate the product of two numbers
- **Divide (÷)**: Calculate quotient (with zero-check protection)

### Special Functions
- **AC (All Clear)**: Reset calculator to initial state
- **DEL (Delete)**: Remove the last digit entered
- **% (Percentage)**: Convert number to percentage form
- **Decimal Point (.)**: Add decimal precision to numbers

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- No additional dependencies required

### Setup Instructions

1. **Download or Clone the Project**
   ```bash
   cd calculator
   ```

2. **Open the Application**
   - Simply double-click `index.html` to open in your default browser
   - OR use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

3. **Start Calculating**
   - Enter numbers using the on-screen buttons or keyboard
   - Press Enter or click "=" to calculate
   - View your calculation history below the display

## ⌨️ Keyboard Shortcuts

| Key | Function |
|-----|----------|
| `0-9` | Input numbers |
| `.` | Decimal point |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |

## 📖 Usage Examples

### Basic Calculation
1. Click `5` → Click `+` → Click `3` → Press `Enter`
2. Result: `8`

### Using Decimal Numbers
1. Click `10` → Click `.` → Click `5` → Click `×` → Click `2` → Press `Enter`
2. Result: `21`

### Percentage Calculation
1. Click `50` → Click `%` → Result: `0.5`

### Using History
1. Click any previous calculation to use its result
2. Continue calculations from that point

## 💾 Data Persistence

- **Calculation History**: Stored in browser's localStorage
- **Maximum History**: Last 50 calculations
- **Persistence**: History survives browser refresh
- **Clear History**: Click "Clear History" button to remove all entries

## 💡 Code Organization

### Calculator Class
The main `Calculator` class handles:
- `clear()`: Resets all values
- `delete()`: Removes last digit
- `appendNumber(number)`: Adds digit to display
- `chooseOperation(operation)`: Sets the operation
- `compute()`: Performs calculation
- `percentage()`: Converts to percentage
- `updateDisplay()`: Updates DOM display
- `formatNumber(number)`: Formats display with commas

### DOM Functions
- `updateHistoryDisplay()`: Renders calculation history
- Event listeners for all buttons

### Utility Functions
- `formatNumber(number)`: Adds thousand separators
- Number validation and formatting

## ✅ Error Handling

The calculator handles:
1. **Division by Zero**: Alert user and clear calculator
2. **Invalid Input**: Prevents multiple decimal points
3. **Operator Chains**: Calculates intermediate results
4. **Empty Operations**: Skips operation if no operand
5. **Number Formatting**: Displays numbers with proper formatting

## 🎨 Design Features

- **Gradient Background**: Purple gradient for visual appeal
- **Button Color Coding**:
  - Numbers: Light gray
  - Operations: Orange
  - Functions: Red
  - Equals: Green
- **Responsive Grid**: 4-column layout that adapts to screen size
- **Hover Effects**: Smooth animations on button interaction
- **History Panel**: Scrollable list with color-coded items
- **Modern Typography**: Clean, readable fonts

## 📱 Responsive Breakpoints

- **Desktop**: Full calculator with 4-column grid
- **Tablet**: Adjusted spacing and button sizes
- **Mobile**: Optimized touch targets and padding
- **Small Mobile**: Compact button sizes with maintained functionality

## 🔒 Security & Performance

- Pure JavaScript, no external libraries
- Efficient calculation using native Math operations
- localStorage for lightweight data persistence
- Input validation prevents calculation errors

## 📝 Comments in Code

The code includes detailed comments for:
- Class structure and methods
- Calculation logic
- Event handling
- DOM manipulation
- Storage operations

## 🎯 Next Steps / Future Enhancements

- [ ] Scientific calculator mode (sin, cos, tan, log, etc.)
- [ ] Unit conversion (length, weight, temperature)
- [ ] Graph visualization for calculations
- [ ] Export calculation history as PDF
- [ ] Undo/Redo functionality
- [ ] Theme customization
- [ ] Calculation memory (M+, M-, MR functions)

## 📄 License

This project is open source and available under the MIT License.

---

**Start calculating!** 🧮✨
