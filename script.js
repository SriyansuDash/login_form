let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
if (currentUser) {
    showSecuredPage();
}
function toggleForm() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
    registerForm.style.display = registerForm.style.display === 'none' ? 'block' : 'none';
    clearMessages();
}

function clearMessages() {
    document.getElementById('login-error').textContent = '';
    document.getElementById('register-error').textContent = '';
    document.getElementById('login-message').textContent = '';
    document.getElementById('register-message').textContent = '';
}


document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessages();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    if (!name || !email || !password || !confirm) {
        document.getElementById('register-error').textContent = 'All fields are required.';
        return;
    }
    if (password !== confirm) {
        document.getElementById('register-error').textContent = 'Passwords do not match.';
        return;
    }
    if (password.length < 6) {
        document.getElementById('register-error').textContent = 'Password must be at least 6 characters.';
        return;
    }


    if (users.find(user => user.email === email)) {
        document.getElementById('register-error').textContent = 'Email already registered.';
        return;
    }


    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('register-message').textContent = 'Registration successful! Please login.';
    toggleForm();
});

document.getElementById('register-password').addEventListener('input', function () {
    const password = this.value;
    const strengthEl = document.getElementById('password-strength');
    if (password.length < 6) {
        strengthEl.textContent = 'Weak';
        strengthEl.className = 'password-strength strength-weak';
    } else if (password.match(/[a-z]/) && password.match(/[A-Z]/) && password.match(/\d/)) {
        strengthEl.textContent = 'Strong';
        strengthEl.className = 'password-strength strength-strong';
    } else {
        strengthEl.textContent = 'Medium';
        strengthEl.className = 'password-strength strength-medium';
    }
});


document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessages();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const remember = document.getElementById('remember').checked;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        if (remember) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
        }
        showSecuredPage();
    } else {
        document.getElementById('login-error').textContent = 'Invalid email or password.';
    }
});


function showSecuredPage() {
    document.getElementById('auth-container').style.display = 'none';
    document.getElementById('secured-container').style.display = 'block';
    const securedDiv = document.querySelector('.secured');
    securedDiv.style.display = 'block';
    document.getElementById('user-name').textContent = currentUser.name;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    document.getElementById('auth-container').style.display = 'block';
    document.getElementById('secured-container').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
    clearMessages();
}