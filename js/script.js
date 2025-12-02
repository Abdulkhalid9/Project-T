// Toggle between login and register forms
function toggleAuthMode() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');

    if (loginForm.classList.contains('hidden')) {
        // Switch to login
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        authTitle.textContent = 'Sign in to your account';
        authSubtitle.innerHTML = 'Or <button onclick="toggleAuthMode()" class="font-medium text-indigo-600 hover:text-indigo-500">create a new account</button>';
    } else {
        // Switch to register
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        authTitle.textContent = 'Create your account';
        authSubtitle.innerHTML = 'Or <button onclick="toggleAuthMode()" class="font-medium text-indigo-600 hover:text-indigo-500">sign in to your existing account</button>';
    }
}

// Simulate login
function simulateLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const userType = document.getElementById('login-user-type').value;

    if (email && password) {
        if (userType === 'tutor') {
            window.location.href = 'tutor_dashboard.html';
        } else {
            window.location.href = 'student_dashboard.html';
        }
    } else {
        alert('Please enter both email and password');
    }
}

// Simulate register
function simulateRegister() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    const terms = document.getElementById('terms').checked;
    const userType = document.getElementById('register-user-type').value;

    if (name && email && password && confirmPassword && terms) {
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        if (userType === 'tutor') {
            window.location.href = 'tutor_dashboard.html';
        } else {
            window.location.href = 'student_dashboard.html';
        }
    } else {
        alert('Please fill in all required fields and accept the terms');
    }
}
