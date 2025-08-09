// Cambio de estilos
document.getElementById('theme').addEventListener('change', function () {
    const themeLink = document.getElementById('theme-style');
    const theme = this.value;

    if (theme === 'light') {
        themeLink.setAttribute('href', 'light.css');
    } else if (theme === 'dark') {
        themeLink.setAttribute('href', 'dark.css');
    } else if (theme === 'none') {
        themeLink.setAttribute('href', '');
    }
});

// Validación de login
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const message = document.getElementById('message');

    if (user === 'umg' && pass === 'admin') {
        message.textContent = '✅ Login exitoso. Bienvenido!';
        message.style.color = 'green';
    } else {
        message.textContent = '❌ Usuario o contraseña incorrectos.';
        message.style.color = 'red';
    }
});
