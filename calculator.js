//alert('welcome to Calculator');
let screen = document.getElementById('screen');
let buttons = document.querySelectorAll('button');
let screenValue = '';
let isDegrees = true;
let memory = 0;
let his = document.getElementsByClassName('history')[0];
function addToHistory(expression, result) {
    const entry = document.createElement('div');
    entry.textContent = `${expression} = ${result}`;
    entry.style.padding = '4px 0';
    his.prepend(entry); // adds newest on top
}
function evaluateExpression(expr) {
    try {
        return eval(expr);
    } catch {
        return "Error";
    }
}
for (item of buttons) {
    item.addEventListener('click', (e) => {
        let buttonText = e.target.innerText;
        console.log(buttonText);
        if (buttonText == 'X') {
            buttonText = '*';
            screenValue += buttonText;
            screen.value = screenValue;
        }

        else if (buttonText == 'AC') {
            screenValue = '';
            screen.value = screenValue;
        }
        else if (buttonText == '=') {
            let result = evaluateExpression(screenValue);
            screen.value = result;
            addToHistory(screenValue, result);
            screenValue = '';
        }
        else if (buttonText === 'sin') {
            let val=eval(screenValue)
            let result = Math.sin(convertAngle(val)).toFixed(4);
            screen.value = result;
            addToHistory(`sin(${val}${isDegrees ? '°' : ' rad'})`, result);
            screenValue = '';
        }
        else if (buttonText === 'cos') {
            let val = eval(screenValue);
            screen.value = Math.cos(convertAngle(val)).toFixed(4);
            addToHistory(`cos(${val}${isDegrees ? '°' : ' rad'})`, screen.value);
            screenValue = '';
            // console.log(`cos(${val}${isDegrees ? '°' : ' rad'}`)
        }
        else if (buttonText === 'tan') {
            let val = eval(screenValue);
            screen.value = Math.tan(convertAngle(val)).toFixed(4);
            addToHistory(`tan(${val}${isDegrees ? '°' : ' rad'})`, screen.value);
            screenValue = '';
        }
        else if (buttonText === 'log') {
            let val = eval(screenValue);
            screen.value = Math.log(val).toFixed(4);
            addToHistory(`log(${screenValue})`, screen.value);
            screenValue = '';
        }
        else if (buttonText === '√') {
            let val = eval(screenValue);
            screen.value = Math.sqrt(val).toFixed(4);
            addToHistory(`√(${screenValue})`, screen.value);
            screenValue = '';
        }
        else if (buttonText === '^') {
            screenValue += '**';
            screen.value = screenValue;
        }
        else if (buttonText === 'π') {
            screenValue += Math.PI.toFixed(4);
            screen.value = screenValue;
        }
        else if (buttonText === 'e') {
            screenValue += Math.E.toFixed(4);
            screen.value = screenValue;
        }
        else if (buttonText === '☀️/🌙') {

            document.body.classList.toggle('light');
        }
        else if (buttonText === 'Deg' || buttonText === 'Rad') {
            isDegrees = !isDegrees;
            e.target.innerText = isDegrees ? 'Deg' : 'Rad';
        }
        else if (buttonText === 'x!') {
            let num = eval(screenValue);
            if (isNaN(num) || num < 0) {
                screen.value = "Error";
            } else {
                let factorial = 1;
                for (let i = 1; i <= num; i++) {
                    factorial *= i;
                }
                console.log(factorial);
                screenValue = factorial;
                screen.value = screenValue;
                addToHistory(`${num}!`, screen.value);
            }
        }
        else {
            screenValue += buttonText;
            screen.value = screenValue;
        }
    })
}
document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)) {
        screenValue += e.key;
        screen.value = screenValue;
    } else if (e.key === 'Enter') {
        let result = evaluateExpression(screenValue);
        screen.value = result;
        addToHistory(screenValue, result);
        screenValue = '';
    } else if (e.key === 'Backspace') {
        screenValue = screenValue.slice(0, -1);
        screen.value = screenValue;
    }
});
function convertAngle(val) {
    return isDegrees ? val * (Math.PI / 180) : val;
}