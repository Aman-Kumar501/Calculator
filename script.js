// Calculator functionality
class Calculator {
    constructor() {
        this.displayElement = document.getElementById('display');
        this.displayValue = '0';
        this.firstValue = null;
        this.operator = null;
        this.shouldResetDisplay = false;
        
        this.init();
    }

    init() {
        // Initialize event listeners
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Number buttons
        const numberButtons = document.querySelectorAll('.number-btn');
        numberButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleNumberInput(e.target.dataset.number);
            });
        });

        // Operator buttons
        const operatorButtons = document.querySelectorAll('.operator-btn');
        operatorButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const operator = e.target.dataset.operator;
                if (operator === '.') {
                    this.handleDecimal();
                } else {
                    this.handleOperator(operator);
                }
            });
        });

        // Function buttons
        const functionButtons = document.querySelectorAll('.function-btn');
        functionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'clear') {
                    this.clear();
                } else if (action === 'delete') {
                    this.deleteLastDigit();
                }
            });
        });

        // Equals button
        const equalsButton = document.querySelector('.equals-btn');
        equalsButton.addEventListener('click', () => {
            this.calculate();
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardInput(e);
        });
    }

    handleNumberInput(number) {
        // If display shows 0 or should reset, replace it
        if (this.displayValue === '0' || this.shouldResetDisplay) {
            this.displayValue = number;
            this.shouldResetDisplay = false;
        } else {
            // Prevent extremely long numbers
            if (this.displayValue.length < 12) {
                this.displayValue += number;
            }
        }
        this.updateDisplay();
    }

    handleDecimal() {
        // Only add decimal if there isn't one already
        if (!this.displayValue.includes('.')) {
            if (this.shouldResetDisplay) {
                this.displayValue = '0.';
                this.shouldResetDisplay = false;
            } else {
                this.displayValue += '.';
            }
            this.updateDisplay();
        }
    }

    handleOperator(operator) {
        const currentValue = parseFloat(this.displayValue);

        // If there's already a pending operation, calculate it first
        if (this.firstValue !== null && this.operator && !this.shouldResetDisplay) {
            this.calculate();
        } else {
            this.firstValue = currentValue;
        }

        this.operator = operator;
        this.shouldResetDisplay = true;
    }

    calculate() {
        // If we don't have enough data, return
        if (this.firstValue === null || this.operator === null) {
            return;
        }

        const secondValue = parseFloat(this.displayValue);
        let result;

        // Use if-else statements for calculation
        if (this.operator === '+') {
            result = this.firstValue + secondValue;
        } else if (this.operator === '-') {
            result = this.firstValue - secondValue;
        } else if (this.operator === '*') {
            result = this.firstValue * secondValue;
        } else if (this.operator === '/') {
            // Handle division by zero
            if (secondValue === 0) {
                alert('Cannot divide by zero!');
                this.clear();
                return;
            }
            result = this.firstValue / secondValue;
        }

        // Round to prevent floating point errors
        result = Math.round(result * 100000000) / 100000000;

        // Update display and reset calculator state
        this.displayValue = result.toString();
        this.firstValue = null;
        this.operator = null;
        this.shouldResetDisplay = true;
        this.updateDisplay();
    }

    deleteLastDigit() {
        if (this.displayValue.length > 1) {
            this.displayValue = this.displayValue.slice(0, -1);
        } else {
            this.displayValue = '0';
        }
        this.updateDisplay();
    }

    clear() {
        this.displayValue = '0';
        this.firstValue = null;
        this.operator = null;
        this.shouldResetDisplay = false;
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayElement.value = this.displayValue;
    }

    handleKeyboardInput(e) {
        // Number keys (0-9)
        if (e.key >= '0' && e.key <= '9') {
            this.handleNumberInput(e.key);
        }
        // Decimal point
        else if (e.key === '.') {
            e.preventDefault();
            this.handleDecimal();
        }
        // Operators
        else if (e.key === '+' || e.key === '-') {
            e.preventDefault();
            this.handleOperator(e.key);
        }
        else if (e.key === '*') {
            e.preventDefault();
            this.handleOperator(e.key);
        }
        else if (e.key === '/') {
            e.preventDefault();
            this.handleOperator(e.key);
        }
        // Enter or equals
        else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calculate();
        }
        // Backspace (delete)
        else if (e.key === 'Backspace') {
            e.preventDefault();
            this.deleteLastDigit();
        }
        // Escape (clear)
        else if (e.key === 'Escape') {
            e.preventDefault();
            this.clear();
        }
    }
}

// Initialize calculator when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new Calculator();
});
