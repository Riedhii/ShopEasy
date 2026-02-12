
// Display messages from URL parameters
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    const success = urlParams.get('success');
    
    const messageDiv = document.getElementById('message');
    
    if (error) {
        messageDiv.textContent = error;
        messageDiv.className = 'message error';
    }
    
    if (success) {
        messageDiv.textContent = success;
        messageDiv.className = 'message success';
    }
};

// Form validation
document.querySelector('.auth-form').addEventListener('submit', function(e) {
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value;
    
    // Password validation
    if (password.length < 6) {
        e.preventDefault();
        const messageDiv = document.getElementById('message');
        messageDiv.textContent = 'Password must be at least 6 characters long!';
        messageDiv.className = 'message error';
        return false;
    }
    
    // Phone validation
    if (phone.length < 10) {
        e.preventDefault();
        const messageDiv = document.getElementById('message');
        messageDiv.textContent = 'Please enter a valid phone number!';
        messageDiv.className = 'message error';
        return false;
    }
});