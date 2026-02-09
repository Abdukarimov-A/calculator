const container = document.querySelector('.container');

// дисплей
const display = document.createElement('div');
display.textContent = '0';

Object.assign(display.style, {
  color: 'white',
  fontSize: '42px',
  textAlign: 'right',
  padding: '20px',
  fontFamily: 'Inter, sans-serif'
});

container.prepend(display);

// логика
const buttons = document.querySelectorAll('.symbols');
let expression = '';

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    switch (value) {
      case 'AC':
        expression = '';
        display.textContent = '0';
        break;

      case '=':
        try {
          expression = eval(expression).toString();
          display.textContent = expression;
        } catch {
          expression = '';
          display.textContent = 'Error';
        }
        break;

      case '+/-':
        expression = (eval(expression) * -1).toString();
        display.textContent = expression;
        break;

      case '%':
        expression = (eval(expression) / 100).toString();
        display.textContent = expression;
        break;

      default:
        expression += value;
        display.textContent = expression;
    }
  });
});
