const passwordInput = document.getElementById('password');
const showPassword = document.querySelector('.show-password');

showPassword.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        showPassword.textContent = 'Hide';
    } else {
        passwordInput.type = 'password';
        showPassword.textContent = 'Show';
    }
});