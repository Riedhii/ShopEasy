
// Display messages from URL parameters
window.onload = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const error = urlParams.get('error');
    const success = urlParams.get('success');
    const message = urlParams.get('message');
    
    const messageDiv = document.getElementById('message');
    
    if (error) {
        messageDiv.textContent = error;
        messageDiv.className = 'message error';
    }
    
    if (success) {
        messageDiv.textContent = success;
        messageDiv.className = 'message success';
    }
    
    if (message) {
        messageDiv.textContent = message;
        messageDiv.className = 'message success';
    }
};