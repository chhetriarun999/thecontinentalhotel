import {validDemoLogin} from './demo.mjs';
const form = document.getElementById('demo-login-form');
const user = document.getElementById('demo-user');
const password = document.getElementById('demo-password');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!validDemoLogin(user.value, password.value)) {
    password.value = '';
    document.getElementById('login-error').textContent = 'Use the displayed demo username and password only.';
    user.focus();
    return;
  }
  form.reset();
  location.href = 'index.html#form';
});
document.getElementById('demo-login').disabled = false;
