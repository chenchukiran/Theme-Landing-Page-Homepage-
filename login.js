// ==================== LOGIN PAGE INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    initializeLoginForm();
});

// ==================== LOGIN FORM ====================

function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const formError = document.getElementById('formError');

        // Validation
        if (!email) {
            showError('formError', 'Email is required');
            return;
        }

        if (!isValidEmail(email)) {
            showError('formError', 'Please enter a valid email');
            return;
        }

        if (!password) {
            showError('formError', 'Password is required');
            return;
        }

        if (password.length < 6) {
            showError('formError', 'Password must be at least 6 characters');
            return;
        }

        // Show loading state
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';

        try {
            // Attempt login
            const result = await loginWithEmail(email, password);

            if (result.success) {
                // Save user email
                localStorage.setItem('userEmail', email);

                // Show success message
                formError.textContent = 'Login successful! Redirecting...';
                formError.style.color = 'var(--accent)';

                // Redirect to dashboard or specified page
                setTimeout(() => {
                    const redirect = new URLSearchParams(window.location.search).get('redirect');
                    window.location.href = redirect || 'dashboard.html';
                }, 1000);
            } else {
                showError('formError', result.error || 'Login failed. Please try again.');
            }
        } catch (error) {
            showError('formError', 'An error occurred. Please try again.');
            console.error('Login error:', error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    // Tab between input fields
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (emailInput && passwordInput) {
        emailInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                passwordInput.focus();
            }
        });

        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    }
}

// ==================== UTILITY FUNCTIONS ====================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        element.style.color = '#ff4444';
    }
}

function clearError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = '';
        element.style.display = 'none';
    }
}
