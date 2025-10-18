let display = document.getElementById('display');
        let modeIndicator = document.getElementById('modeIndicator');
        let isOn = true;
        let angleMode = 'DEG';
        let currentValue = '0';
        let previousValue = null;
        let operation = null;
        let waitingForOperand = false;
        let memory = 0;
        let history = [];

        function updateDisplay() {
            display.textContent = currentValue;
        }

        function turnOff() {
            isOn = false;
            display.classList.add('off');
            currentValue = '';
            updateDisplay();
        }

        function turnOn() {
            isOn = true;
            display.classList.remove('off');
            currentValue = '0';
            updateDisplay();
        }

        function toggleMode() {
            if (!isOn) return;
            if (angleMode === 'DEG') {
                angleMode = 'RAD';
            } else if (angleMode === 'RAD') {
                angleMode = 'GRAD';
            } else {
                angleMode = 'DEG';
            }
            modeIndicator.textContent = 'MODE: ' + angleMode;
        }

        function appendNumber(num) {
            if (!isOn) return;

            if (waitingForOperand) {
                currentValue = String(num);
                waitingForOperand = false;
            } else {
                currentValue = currentValue === '0' ? String(num) : currentValue + num;
            }
            updateDisplay();
        }

        function appendDecimal() {
            if (!isOn) return;

            if (waitingForOperand) {
                currentValue = '0.';
                waitingForOperand = false;
            } else if (currentValue.indexOf('.') === -1) {
                currentValue += '.';
            }
            updateDisplay();
        }

        function setOperation(op) {
            if (!isOn) return;

            const inputValue = parseFloat(currentValue);

            if (previousValue === null) {
                previousValue = inputValue;
            } else if (operation) {
                const result = performCalculation(previousValue, inputValue, operation);
                currentValue = String(result);
                previousValue = result;
                updateDisplay();
            }

            waitingForOperand = true;
            operation = op;
        }

        function setPowerOperation() {
            if (!isOn) return;
            setOperation('^');
        }

        function performCalculation(first, second, op) {
            switch (op) {
                case '+': return first + second;
                case '-': return first - second;
                case 'x': return first * second;
                case '/': return second !== 0 ? first / second : 0;
                case '^': return Math.pow(first, second);
                default: return second;
            }
        }

        function calculate() {
            if (!isOn) return;

            const inputValue = parseFloat(currentValue);

            if (operation && previousValue !== null) {
                const result = performCalculation(previousValue, inputValue, operation);
                const calculation = `${previousValue} ${operation} ${inputValue} = ${result}`;
                history.push(calculation);

                currentValue = String(result);
                previousValue = null;
                operation = null;
                waitingForOperand = true;
                updateDisplay();
            }
        }

        function square() {
            if (!isOn) return;
            const value = parseFloat(currentValue);
            const result = value * value;
            history.push(`${value}² = ${result}`);
            currentValue = String(result);
            waitingForOperand = true;
            updateDisplay();
        }

        function convertAngle(value) {
            if (angleMode === 'RAD') return value;
            if (angleMode === 'DEG') return value * Math.PI / 180;
            if (angleMode === 'GRAD') return value * Math.PI / 200;
            return value;
        }

        function applyFunction(func) {
            if (!isOn) return;

            const value = parseFloat(currentValue);
            let result;

            switch (func) {
                case 'sin':
                    result = Math.sin(convertAngle(value));
                    history.push(`sin(${value}) = ${result}`);
                    break;
                case 'cos':
                    result = Math.cos(convertAngle(value));
                    history.push(`cos(${value}) = ${result}`);
                    break;
                case 'tan':
                    result = Math.tan(convertAngle(value));
                    history.push(`tan(${value}) = ${result}`);
                    break;
                case 'cotan':
                    const tanValue = Math.tan(convertAngle(value));
                    result = tanValue !== 0 ? 1 / tanValue : 0;
                    history.push(`cotan(${value}) = ${result}`);
                    break;
                case 'ln':
                    result = value > 0 ? Math.log(value) : 0;
                    history.push(`ln(${value}) = ${result}`);
                    break;
                case 'e':
                    result = Math.exp(value);
                    history.push(`e^${value} = ${result}`);
                    break;
            }

            currentValue = String(result);
            waitingForOperand = true;
            updateDisplay();
        }

        function clearAll() {
            if (!isOn) return;
            currentValue = '0';
            previousValue = null;
            operation = null;
            waitingForOperand = false;
            updateDisplay();
        }

        function memoryStore() {
            if (!isOn) return;
            memory = parseFloat(currentValue);
            alert('Valeur mise en mémoire: ' + memory);
        }

        function memoryRecall() {
            if (!isOn) return;
            currentValue = String(memory);
            waitingForOperand = true;
            updateDisplay();
        }

        function showHistoryPopup() {
            if (!isOn) return;
            const historyContent = document.getElementById('historyContent');
            historyContent.innerHTML = '';

            if (history.length === 0) {
                historyContent.innerHTML = '<div class="history-item">Aucun historique</div>';
            } else {
                history.slice().reverse().forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'history-item';
                    div.textContent = item;
                    historyContent.appendChild(div);
                });
            }

            document.getElementById('historyPopup').classList.add('active');
            document.getElementById('overlay').classList.add('active');
        }

        function showMemoryPopup() {
            if (!isOn) return;
            const memoryContent = document.getElementById('memoryContent');
            memoryContent.innerHTML = `<div class="memory-item">Valeur en mémoire: ${memory}</div>`;

            document.getElementById('memoryPopup').classList.add('active');
            document.getElementById('overlay').classList.add('active');
        }

        function closePopups() {
            document.getElementById('historyPopup').classList.remove('active');
            document.getElementById('memoryPopup').classList.remove('active');
            document.getElementById('overlay').classList.remove('active');
        }