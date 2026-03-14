// ===== Portal JavaScript =====

// Sample student data (In real application, this would come from a database)
const studentData = {
    'JV2024001': {
        password: 'parent123',
        name: 'Rahul Kumar',
        class: 'X-A',
        roll: '15',
        admissionNo: 'JV2024001'
    },
    'JV2024002': {
        password: 'parent456',
        name: 'Priya Sharma',
        class: 'IX-B',
        roll: '08',
        admissionNo: 'JV2024002'
    }
};

// DOM Elements
const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = sessionStorage.getItem('loggedInStudent');
    if (loggedInUser) {
        const userData = JSON.parse(loggedInUser);
        showDashboard(userData);
    }
});

// Login Form Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value.trim();
    const password = document.getElementById('password').value;
    
    // Validate credentials
    if (studentData[studentId] && studentData[studentId].password === password) {
        const userData = studentData[studentId];
        
        // Save to session storage
        sessionStorage.setItem('loggedInStudent', JSON.stringify(userData));
        
        // Show dashboard
        showDashboard(userData);
        
        // Show success message
        showNotification('Login successful! Welcome back.', 'success');
    } else {
        showNotification('Invalid Student ID or Password. Please try again.', 'error');
    }
});

// Show Dashboard
function showDashboard(userData) {
    loginSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    
    // Update student info
    document.getElementById('studentName').textContent = userData.name;
    document.getElementById('studentClass').textContent = userData.class;
    document.getElementById('studentRoll').textContent = userData.roll;
    document.getElementById('admissionNo').textContent = userData.admissionNo;
}

// Logout Function
function logout() {
    sessionStorage.removeItem('loggedInStudent');
    loginSection.style.display = 'block';
    dashboardSection.style.display = 'none';
    loginForm.reset();
    showNotification('You have been logged out successfully.', 'info');
}

// Toggle Password Visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.password-toggle i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// Tab Switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and panes
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked button and corresponding pane
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Payment Modal Functions
function showPaymentModal() {
    document.getElementById('paymentModal').classList.add('show');
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('show');
}

// Process Payment (Demo)
function processPayment() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // Show processing message
    showNotification('Processing payment...', 'info');
    
    // Simulate payment processing
    setTimeout(() => {
        closePaymentModal();
        showNotification('Payment of ₹15,000 successful! Receipt will be sent to your email.', 'success');
    }, 2000);
}

// Close modal when clicking outside
document.getElementById('paymentModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('paymentModal')) {
        closePaymentModal();
    }
});

// Notification System
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 500;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    
    if (type === 'success') {
        notification.style.background = '#4CAF50';
        notification.style.color = '#fff';
    } else if (type === 'error') {
        notification.style.background = '#f44336';
        notification.style.color = '#fff';
    } else {
        notification.style.background = '#2196F3';
        notification.style.color = '#fff';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mobile Menu (from main site)
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

console.log('Parents Portal - Loaded Successfully');
