// ===== Admin Dashboard JavaScript =====

// Admin Credentials (Demo)
const adminCredentials = {
    username: 'admin',
    password: 'admin123'
};

// DOM Elements
const adminLoginSection = document.getElementById('adminLoginSection');
const adminDashboard = document.getElementById('adminDashboard');
const adminLoginForm = document.getElementById('adminLoginForm');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const feeTabs = document.querySelectorAll('.fee-tab');
const feeTabContents = document.querySelectorAll('.fee-tab-content');

// Check if admin is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isAdminLoggedIn === 'true') {
        showAdminDashboard();
    }
});

// Admin Login Form Handler
adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    if (username === adminCredentials.username && password === adminCredentials.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        showAdminDashboard();
        showNotification('Welcome to Admin Dashboard!', 'success');
    } else {
        showNotification('Invalid username or password!', 'error');
    }
});

// Show Admin Dashboard
function showAdminDashboard() {
    adminLoginSection.style.display = 'none';
    adminDashboard.style.display = 'flex';
}

// Admin Logout
function adminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    adminDashboard.style.display = 'none';
    adminLoginSection.style.display = 'flex';
    adminLoginForm.reset();
    showNotification('You have been logged out.', 'info');
}

// Toggle Admin Password Visibility
function toggleAdminPassword() {
    const passwordInput = document.getElementById('adminPassword');
    const toggleIcon = document.querySelector('.admin-login-form .password-toggle i');
    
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

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    sidebar.classList.toggle('collapsed');
    sidebar.classList.toggle('show');
}

// Toggle Profile Dropdown
function toggleProfileMenu() {
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('show');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const profile = document.querySelector('.admin-profile');
    const dropdown = document.getElementById('profileDropdown');
    
    if (!profile.contains(e.target) && dropdown) {
        dropdown.classList.remove('show');
    }
});

// Navigation Handler
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = item.getAttribute('data-section');
        
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Update page title
        document.getElementById('pageTitle').textContent = item.textContent.trim();
        
        // Show corresponding section
        contentSections.forEach(section => section.classList.remove('active'));
        document.getElementById(sectionId + 'Section').classList.add('active');
        
        // Close sidebar on mobile
        if (window.innerWidth < 992) {
            document.querySelector('.admin-sidebar').classList.remove('show');
        }
    });
});

// Fee Management Tabs
feeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-fee-tab');
        
        // Update active tab
        feeTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Show corresponding content
        feeTabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(tabId + 'Tab').classList.add('active');
    });
});

// Modal Functions
function showAddStudentModal() {
    document.getElementById('addStudentModal').classList.add('show');
}

function showCollectFeeModal() {
    document.getElementById('collectFeeModal').classList.add('show');
}

function showAddNoticeModal() {
    showNotification('Add Notice modal - Coming soon!', 'info');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Close modal when clicking outside
document.querySelectorAll('.admin-modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// Add Student
function addStudent() {
    const form = document.getElementById('addStudentForm');
    
    // Simple validation
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#f44336';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        showNotification('Student added successfully!', 'success');
        closeModal('addStudentModal');
        form.reset();
    } else {
        showNotification('Please fill all required fields!', 'error');
    }
}

// Collect Fee
function collectFee() {
    showNotification('Fee collected successfully! Receipt generated.', 'success');
    closeModal('collectFeeModal');
    document.getElementById('collectFeeForm').reset();
}

// Load Marks Entry
function loadMarksEntry() {
    const classVal = document.getElementById('marksClass').value;
    const section = document.getElementById('marksSection').value;
    const exam = document.getElementById('marksExam').value;
    const subject = document.getElementById('marksSubject').value;
    
    if (!classVal || !section || !exam || !subject) {
        showNotification('Please select all filters!', 'error');
        return;
    }
    
    showNotification('Students loaded for marks entry.', 'success');
}

// Save Marks
function saveMarks() {
    const marksInputs = document.querySelectorAll('.marks-input');
    let isValid = true;
    
    marksInputs.forEach(input => {
        const value = parseInt(input.value);
        if (isNaN(value) || value < 0 || value > 100) {
            isValid = false;
            input.style.borderColor = '#f44336';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (isValid) {
        showNotification('Marks saved successfully!', 'success');
    } else {
        showNotification('Please enter valid marks (0-100)!', 'error');
    }
}

// Load Attendance
function loadAttendance() {
    showNotification('Attendance loaded successfully!', 'success');
}

// Save Attendance
function saveAttendance() {
    showNotification('Attendance saved successfully!', 'success');
}

// Generate Report
function generateReport(type) {
    const reportNames = {
        'daily': 'Daily Collection Report',
        'monthly': 'Monthly Report',
        'classwise': 'Class-wise Report',
        'defaulters': 'Defaulters List'
    };
    
    showNotification(`Generating ${reportNames[type]}...`, 'info');
    
    setTimeout(() => {
        showNotification(`${reportNames[type]} generated successfully!`, 'success');
    }, 1500);
}

// Select All Checkbox
const selectAllCheckbox = document.getElementById('selectAll');
if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('#studentsTableBody input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
    });
}

// Marks Input - Auto Calculate Grade
document.querySelectorAll('.marks-input').forEach(input => {
    input.addEventListener('change', function() {
        const marks = parseInt(this.value);
        const row = this.closest('tr');
        const gradeBadge = row.querySelector('.grade-badge');
        
        let grade = '';
        if (marks >= 90) grade = 'A+';
        else if (marks >= 80) grade = 'A';
        else if (marks >= 70) grade = 'B+';
        else if (marks >= 60) grade = 'B';
        else if (marks >= 50) grade = 'C';
        else if (marks >= 35) grade = 'D';
        else grade = 'F';
        
        gradeBadge.textContent = grade;
    });
});

// Notification System
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.admin-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `admin-notification admin-notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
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

// Responsive sidebar handling
window.addEventListener('resize', () => {
    const sidebar = document.querySelector('.admin-sidebar');
    if (window.innerWidth >= 992) {
        sidebar.classList.remove('show');
        sidebar.classList.remove('collapsed');
    }
});

console.log('Admin Dashboard - Loaded Successfully');
