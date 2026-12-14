(function () {
  'use strict';
  var form = document.getElementById('login-form');
  var email = document.getElementById('email');
  var password = document.getElementById('password');
  var submit = document.getElementById('submit-login');
  var toggle = document.getElementById('toggle-password');
  var error = document.getElementById('login-error');
  var status = document.getElementById('login-status');
  var busy = false;
  function validate(input) {
    var message = input === email
      ? (!email.value.trim() || !email.validity.valid ? '请输入有效邮箱，例如 demo@example.com。' : '')
      : (password.value.length < 8 ? '演示密码至少需要 8 个字符。' : '');
    document.getElementById(input.id + '-error').textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }
  [email, password].forEach(function (input) {
    input.addEventListener('input', function () {
      if (input.hasAttribute('aria-invalid')) validate(input);
      error.textContent = ''; status.textContent = '';
    });
  });
  toggle.addEventListener('click', function () {
    var show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    toggle.textContent = show ? '隐藏密码' : '显示密码';
    toggle.setAttribute('aria-pressed', String(show));
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (busy) return;
    error.textContent = ''; status.textContent = '';
    var emailValid = validate(email), passwordValid = validate(password);
    if (!emailValid || !passwordValid) { (!emailValid ? email : password).focus(); return; }
    busy = true;
    var shouldFail = email.value.trim().toLowerCase() === 'fail@example.com';
    submit.disabled = email.disabled = password.disabled = toggle.disabled = true;
    submit.textContent = '登录中…'; form.setAttribute('aria-busy', 'true');
    window.setTimeout(function () {
      busy = false;
      submit.disabled = email.disabled = password.disabled = toggle.disabled = false;
      submit.textContent = '登录并继续'; form.setAttribute('aria-busy', 'false');
      if (shouldFail) error.textContent = '本次演示登录失败，请修改邮箱后重试。';
      else { status.textContent = '演示登录成功，可以继续报名。'; password.value = ''; }
    }, 650);
  });
}());
