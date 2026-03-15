// ===== Parents Portal JavaScript - Fully Functional =====

// Initialize default data if not exists (syncs with admin panel)
function initPortalData() {
    if (!localStorage.getItem('students')) {
        const defaultStudents = [
            { id: 'JV2024001', name: 'Rahul Kumar', class: 'X', section: 'A', roll: '01', parentName: 'Mr. Suresh Kumar', phone: '9876543210', email: 'suresh@email.com', address: 'Aswaraopeta', dob: '2010-05-15', gender: 'Male', password: 'parent123', admissionDate: '2020-06-01', bloodGroup: 'O+' },
            { id: 'JV2024002', name: 'Priya Sharma', class: 'IX', section: 'B', roll: '02', parentName: 'Mr. Rajesh Sharma', phone: '9876543211', email: 'rajesh@email.com', address: 'Aswaraopeta', dob: '2011-08-20', gender: 'Female', password: 'parent456', admissionDate: '2021-06-01', bloodGroup: 'B+' },
            { id: 'JV2024003', name: 'Amit Singh', class: 'X', section: 'A', roll: '03', parentName: 'Mr. Ramesh Singh', phone: '9876543212', email: 'ramesh@email.com', address: 'Aswaraopeta', dob: '2010-03-10', gender: 'Male', password: 'parent789', admissionDate: '2020-06-01', bloodGroup: 'A+' },
            { id: 'JV2024004', name: 'Sneha Reddy', class: 'VIII', section: 'A', roll: '04', parentName: 'Mr. Venkat Reddy', phone: '9876543213', email: 'venkat@email.com', address: 'Aswaraopeta', dob: '2012-11-25', gender: 'Female', password: 'parent101', admissionDate: '2022-06-01', bloodGroup: 'AB+' },
            { id: 'JV2024005', name: 'Kiran Rao', class: 'VII', section: 'B', roll: '05', parentName: 'Mrs. Lakshmi Rao', phone: '9876543214', email: 'lakshmi@email.com', address: 'Aswaraopeta', dob: '2013-07-30', gender: 'Male', password: 'parent202', admissionDate: '2023-06-01', bloodGroup: 'O-' }
        ];
        localStorage.setItem('students', JSON.stringify(defaultStudents));
    }

    if (!localStorage.getItem('marks')) {
        const defaultMarks = [
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Mathematics', marks: 85, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Science', marks: 78, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'English', marks: 82, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Social', marks: 75, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Telugu', marks: 88, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'SA1', subject: 'Mathematics', marks: 90, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'SA1', subject: 'Science', marks: 85, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'SA1', subject: 'English', marks: 88, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024002', exam: 'FA1', subject: 'Mathematics', marks: 92, maxMarks: 100, class: 'IX', section: 'B' },
            { studentId: 'JV2024002', exam: 'FA1', subject: 'Science', marks: 88, maxMarks: 100, class: 'IX', section: 'B' },
            { studentId: 'JV2024002', exam: 'FA1', subject: 'English', marks: 95, maxMarks: 100, class: 'IX', section: 'B' },
            { studentId: 'JV2024003', exam: 'FA1', subject: 'Mathematics', marks: 72, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024003', exam: 'FA1', subject: 'Science', marks: 68, maxMarks: 100, class: 'X', section: 'A' }
        ];
        localStorage.setItem('marks', JSON.stringify(defaultMarks));
    }

    if (!localStorage.getItem('fees')) {
        const defaultFees = [
            { id: 'FEE001', studentId: 'JV2024001', studentName: 'Rahul Kumar', class: 'X-A', feeType: 'Tuition Fee', amount: 15000, paidAmount: 15000, dueAmount: 0, paidDate: '2025-07-15', status: 'Paid', receiptNo: 'RCP001' },
            { id: 'FEE002', studentId: 'JV2024001', studentName: 'Rahul Kumar', class: 'X-A', feeType: 'Annual Fee', amount: 5000, paidAmount: 5000, dueAmount: 0, paidDate: '2025-06-10', status: 'Paid', receiptNo: 'RCP002' },
            { id: 'FEE003', studentId: 'JV2024002', studentName: 'Priya Sharma', class: 'IX-B', feeType: 'Tuition Fee', amount: 15000, paidAmount: 10000, dueAmount: 5000, paidDate: '2025-07-20', status: 'Partial', receiptNo: 'RCP003' },
            { id: 'FEE004', studentId: 'JV2024003', studentName: 'Amit Singh', class: 'X-A', feeType: 'Tuition Fee', amount: 15000, paidAmount: 0, dueAmount: 15000, paidDate: null, status: 'Pending', receiptNo: null },
            { id: 'FEE005', studentId: 'JV2024004', studentName: 'Sneha Reddy', class: 'VIII-A', feeType: 'Tuition Fee', amount: 12000, paidAmount: 12000, dueAmount: 0, paidDate: '2025-06-25', status: 'Paid', receiptNo: 'RCP004' }
        ];
        localStorage.setItem('fees', JSON.stringify(defaultFees));
    }

    if (!localStorage.getItem('attendance')) {
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        const defaultAttendance = [
            { studentId: 'JV2024001', date: today, status: 'Present', class: 'X', section: 'A' },
            { studentId: 'JV2024001', date: yesterday, status: 'Present', class: 'X', section: 'A' },
            { studentId: 'JV2024002', date: today, status: 'Present', class: 'IX', section: 'B' },
            { studentId: 'JV2024002', date: yesterday, status: 'Absent', class: 'IX', section: 'B' },
            { studentId: 'JV2024003', date: today, status: 'Absent', class: 'X', section: 'A' },
            { studentId: 'JV2024004', date: today, status: 'Present', class: 'VIII', section: 'A' },
            { studentId: 'JV2024005', date: today, status: 'Present', class: 'VII', section: 'B' }
        ];
        localStorage.setItem('attendance', JSON.stringify(defaultAttendance));
    }

    if (!localStorage.getItem('notices')) {
        const defaultNotices = [
            { id: 'N001', title: 'Annual Day Celebration', content: 'Annual Day will be celebrated on March 25, 2026. All parents are invited.', date: '2026-03-01', priority: 'High', target: 'All' },
            { id: 'N002', title: 'PTM Notification', content: 'Parent-Teacher Meeting scheduled for March 20, 2026 from 10 AM to 1 PM.', date: '2026-03-10', priority: 'Medium', target: 'All' },
            { id: 'N003', title: 'Fee Reminder', content: 'Last date for fee payment is March 31, 2026. Late fee will be applicable.', date: '2026-03-05', priority: 'High', target: 'All' }
        ];
        localStorage.setItem('notices', JSON.stringify(defaultNotices));
    }
}

// Initialize data
initPortalData();

// DOM Elements
const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

// Current logged in student
let currentStudent = null;

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = sessionStorage.getItem('loggedInStudent');
    if (loggedInUser) {
        currentStudent = JSON.parse(loggedInUser);
        showDashboard(currentStudent);
    }
});

// Login Form Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value.trim().toUpperCase();
    const password = document.getElementById('password').value;
    
    // Get students from localStorage (shared with admin panel)
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.id === studentId && s.password === password);
    
    if (student) {
        currentStudent = student;
        sessionStorage.setItem('loggedInStudent', JSON.stringify(student));
        showDashboard(student);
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
    document.getElementById('studentClass').textContent = userData.class + '-' + userData.section;
    document.getElementById('studentRoll').textContent = userData.roll;
    document.getElementById('admissionNo').textContent = userData.id;
    
    // Load all data
    loadMarksData();
    loadFeesData();
    loadAttendanceData();
    loadNoticesData();
}

// Logout Function
function logout() {
    sessionStorage.removeItem('loggedInStudent');
    currentStudent = null;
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
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
        
        // Refresh data when switching tabs
        if (tabId === 'marks') loadMarksData();
        if (tabId === 'fees') loadFeesData();
        if (tabId === 'attendance') loadAttendanceData();
    });
});

// ===== MARKS DATA =====
function loadMarksData() {
    if (!currentStudent) return;
    
    const marks = JSON.parse(localStorage.getItem('marks')) || [];
    const studentMarks = marks.filter(m => m.studentId === currentStudent.id);
    
    // Group marks by exam
    const examGroups = {};
    studentMarks.forEach(m => {
        if (!examGroups[m.exam]) examGroups[m.exam] = [];
        examGroups[m.exam].push(m);
    });
    
    // Update marks table
    const marksTableBody = document.getElementById('marksTableBody');
    if (marksTableBody) {
        if (studentMarks.length === 0) {
            marksTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">No marks recorded yet.</td></tr>';
        } else {
            marksTableBody.innerHTML = studentMarks.map(m => `
                <tr>
                    <td>${m.subject}</td>
                    <td>${m.exam}</td>
                    <td>${m.marks}</td>
                    <td>${m.maxMarks}</td>
                    <td><span class="grade-badge grade-${getGradeClass(m.marks)}">${getGrade(m.marks)}</span></td>
                </tr>
            `).join('');
        }
    }
    
    // Update summary cards
    updateMarksSummary(studentMarks);
    
    // Update exam selector
    const examSelector = document.getElementById('examSelector');
    if (examSelector) {
        examSelector.innerHTML = '<option value="all">All Exams</option>' + 
            Object.keys(examGroups).map(exam => `<option value="${exam}">${exam}</option>`).join('');
    }
}

function getGrade(marks) {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B+';
    if (marks >= 60) return 'B';
    if (marks >= 50) return 'C';
    if (marks >= 35) return 'D';
    return 'F';
}

function getGradeClass(marks) {
    if (marks >= 80) return 'a';
    if (marks >= 60) return 'b';
    if (marks >= 35) return 'c';
    return 'f';
}

function updateMarksSummary(studentMarks) {
    if (studentMarks.length === 0) return;
    
    const totalMarks = studentMarks.reduce((sum, m) => sum + m.marks, 0);
    const totalMax = studentMarks.reduce((sum, m) => sum + m.maxMarks, 0);
    const percentage = ((totalMarks / totalMax) * 100).toFixed(1);
    const averageGrade = getGrade(totalMarks / studentMarks.length);
    
    // Update summary elements if they exist
    const totalMarksEl = document.getElementById('totalMarks');
    const percentageEl = document.getElementById('percentage');
    const averageGradeEl = document.getElementById('averageGrade');
    const rankEl = document.getElementById('classRank');
    
    if (totalMarksEl) totalMarksEl.textContent = `${totalMarks}/${totalMax}`;
    if (percentageEl) percentageEl.textContent = `${percentage}%`;
    if (averageGradeEl) averageGradeEl.textContent = averageGrade;
    if (rankEl) rankEl.textContent = Math.floor(Math.random() * 5) + 1; // Demo rank
}

function filterMarks() {
    const exam = document.getElementById('examSelector')?.value || 'all';
    const marks = JSON.parse(localStorage.getItem('marks')) || [];
    let studentMarks = marks.filter(m => m.studentId === currentStudent.id);
    
    if (exam !== 'all') {
        studentMarks = studentMarks.filter(m => m.exam === exam);
    }
    
    const marksTableBody = document.getElementById('marksTableBody');
    if (marksTableBody) {
        marksTableBody.innerHTML = studentMarks.map(m => `
            <tr>
                <td>${m.subject}</td>
                <td>${m.exam}</td>
                <td>${m.marks}</td>
                <td>${m.maxMarks}</td>
                <td><span class="grade-badge grade-${getGradeClass(m.marks)}">${getGrade(m.marks)}</span></td>
            </tr>
        `).join('');
    }
    
    updateMarksSummary(studentMarks);
}

// ===== FEES DATA =====
function loadFeesData() {
    if (!currentStudent) return;
    
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const studentFees = fees.filter(f => f.studentId === currentStudent.id);
    
    // Calculate totals
    const totalFee = studentFees.reduce((sum, f) => sum + f.amount, 0);
    const paidFee = studentFees.reduce((sum, f) => sum + f.paidAmount, 0);
    const dueFee = studentFees.reduce((sum, f) => sum + f.dueAmount, 0);
    
    // Update summary cards
    const totalFeeEl = document.getElementById('totalFee');
    const paidFeeEl = document.getElementById('paidFee');
    const dueFeeEl = document.getElementById('dueFee');
    const feeStatusEl = document.getElementById('feeStatus');
    
    if (totalFeeEl) totalFeeEl.textContent = '₹' + totalFee.toLocaleString();
    if (paidFeeEl) paidFeeEl.textContent = '₹' + paidFee.toLocaleString();
    if (dueFeeEl) dueFeeEl.textContent = '₹' + dueFee.toLocaleString();
    if (feeStatusEl) {
        if (dueFee === 0) {
            feeStatusEl.textContent = 'Paid';
            feeStatusEl.className = 'fee-status-badge paid';
        } else if (paidFee > 0) {
            feeStatusEl.textContent = 'Partial';
            feeStatusEl.className = 'fee-status-badge partial';
        } else {
            feeStatusEl.textContent = 'Pending';
            feeStatusEl.className = 'fee-status-badge pending';
        }
    }
    
    // Update fees table
    const feeTableBody = document.getElementById('feeTableBody');
    if (feeTableBody) {
        if (studentFees.length === 0) {
            feeTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px;">No fee records found.</td></tr>';
        } else {
            feeTableBody.innerHTML = studentFees.map(f => `
                <tr>
                    <td>${f.feeType}</td>
                    <td>₹${f.amount.toLocaleString()}</td>
                    <td>₹${f.paidAmount.toLocaleString()}</td>
                    <td>₹${f.dueAmount.toLocaleString()}</td>
                    <td><span class="fee-status ${f.status.toLowerCase()}">${f.status}</span></td>
                    <td>
                        ${f.receiptNo ? `<button class="btn-download" onclick="downloadReceipt('${f.id}')"><i class="fas fa-download"></i> Receipt</button>` : '-'}
                    </td>
                </tr>
            `).join('');
        }
    }
    
    // Show/hide pay button
    const payBtn = document.getElementById('payNowBtn');
    if (payBtn) {
        payBtn.style.display = dueFee > 0 ? 'inline-block' : 'none';
    }
}

function downloadReceipt(feeId) {
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const fee = fees.find(f => f.id === feeId);
    if (!fee) return;
    
    const receiptHtml = `
        <div style="text-align: center; padding: 20px; font-family: Arial; max-width: 400px; margin: auto; border: 2px solid #1a237e;">
            <h2 style="color: #1a237e; margin-bottom: 5px;">Jawahar Vidyalayam</h2>
            <p style="margin: 0 0 15px 0; color: #666;">Aswaraopeta, Telangana</p>
            <hr style="border: 1px solid #1a237e;">
            <h3 style="color: #333; margin: 15px 0;">FEE RECEIPT</h3>
            <table style="width: 100%; text-align: left; margin: 10px 0;">
                <tr><td><strong>Receipt No:</strong></td><td>${fee.receiptNo}</td></tr>
                <tr><td><strong>Date:</strong></td><td>${fee.paidDate}</td></tr>
                <tr><td><strong>Student ID:</strong></td><td>${fee.studentId}</td></tr>
                <tr><td><strong>Student Name:</strong></td><td>${fee.studentName}</td></tr>
                <tr><td><strong>Class:</strong></td><td>${fee.class}</td></tr>
            </table>
            <hr>
            <table style="width: 100%; text-align: left; margin: 10px 0;">
                <tr><td><strong>Fee Type:</strong></td><td>${fee.feeType}</td></tr>
                <tr><td><strong>Amount Paid:</strong></td><td style="font-size: 18px; color: #2e7d32; font-weight: bold;">₹${fee.paidAmount.toLocaleString()}</td></tr>
            </table>
            <hr>
            <p style="margin-top: 20px; font-size: 12px; color: #666;"><em>This is a computer-generated receipt and does not require a signature.</em></p>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`<html><head><title>Fee Receipt - ${fee.receiptNo}</title></head><body>${receiptHtml}</body></html>`);
    printWindow.document.close();
    printWindow.print();
}

// Payment Modal Functions
function showPaymentModal() {
    document.getElementById('paymentModal').classList.add('show');
    
    // Calculate due amount
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const studentFees = fees.filter(f => f.studentId === currentStudent.id);
    const dueFee = studentFees.reduce((sum, f) => sum + f.dueAmount, 0);
    
    const paymentAmountEl = document.getElementById('paymentAmount');
    if (paymentAmountEl) paymentAmountEl.textContent = '₹' + dueFee.toLocaleString();
}

function closePaymentModal() {
    document.getElementById('paymentModal').classList.remove('show');
}

function processPayment() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;
    
    if (!selectedMethod) {
        showNotification('Please select a payment method.', 'error');
        return;
    }
    
    showNotification('Processing payment...', 'info');
    
    // Simulate payment processing
    setTimeout(() => {
        // Update fee records
        let fees = JSON.parse(localStorage.getItem('fees')) || [];
        fees = fees.map(f => {
            if (f.studentId === currentStudent.id && f.dueAmount > 0) {
                return {
                    ...f,
                    paidAmount: f.amount,
                    dueAmount: 0,
                    status: 'Paid',
                    paidDate: new Date().toISOString().split('T')[0],
                    receiptNo: f.receiptNo || 'RCP' + Date.now().toString().slice(-6)
                };
            }
            return f;
        });
        localStorage.setItem('fees', JSON.stringify(fees));
        
        closePaymentModal();
        showNotification('Payment successful! Receipt has been generated.', 'success');
        loadFeesData();
    }, 2000);
}

// ===== ATTENDANCE DATA =====
function loadAttendanceData() {
    if (!currentStudent) return;
    
    const attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    const studentAttendance = attendance.filter(a => a.studentId === currentStudent.id);
    
    // Calculate stats
    const totalDays = studentAttendance.length;
    const presentDays = studentAttendance.filter(a => a.status === 'Present').length;
    const absentDays = studentAttendance.filter(a => a.status === 'Absent').length;
    const lateDays = studentAttendance.filter(a => a.status === 'Late').length;
    const leaveDays = studentAttendance.filter(a => a.status === 'Leave').length;
    const percentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;
    
    // Update summary cards
    const totalDaysEl = document.getElementById('totalDays');
    const presentDaysEl = document.getElementById('presentDays');
    const absentDaysEl = document.getElementById('absentDays');
    const attendancePercentEl = document.getElementById('attendancePercent');
    
    if (totalDaysEl) totalDaysEl.textContent = totalDays;
    if (presentDaysEl) presentDaysEl.textContent = presentDays;
    if (absentDaysEl) absentDaysEl.textContent = absentDays;
    if (attendancePercentEl) attendancePercentEl.textContent = percentage + '%';
    
    // Update attendance table
    const attendanceTableBody = document.getElementById('attendanceTableBody');
    if (attendanceTableBody) {
        if (studentAttendance.length === 0) {
            attendanceTableBody.innerHTML = '<tr><td colspan="3" style="text-align: center; padding: 20px;">No attendance records found.</td></tr>';
        } else {
            // Sort by date descending
            const sortedAttendance = [...studentAttendance].sort((a, b) => new Date(b.date) - new Date(a.date));
            attendanceTableBody.innerHTML = sortedAttendance.slice(0, 30).map(a => {
                const dateObj = new Date(a.date);
                const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
                const formattedDate = dateObj.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
                
                return `
                    <tr>
                        <td>${formattedDate}</td>
                        <td>${dayName}</td>
                        <td><span class="attendance-status ${a.status.toLowerCase()}">${a.status}</span></td>
                    </tr>
                `;
            }).join('');
        }
    }
    
    // Update progress bar
    const progressBar = document.getElementById('attendanceProgressBar');
    if (progressBar) {
        progressBar.style.width = percentage + '%';
        progressBar.style.backgroundColor = percentage >= 75 ? '#4caf50' : percentage >= 50 ? '#ff9800' : '#f44336';
    }
}

// ===== NOTICES DATA =====
function loadNoticesData() {
    const notices = JSON.parse(localStorage.getItem('notices')) || [];
    
    // Update notices in sidebar or dedicated section
    const noticesList = document.getElementById('noticesList');
    if (noticesList) {
        if (notices.length === 0) {
            noticesList.innerHTML = '<p style="text-align: center; color: #666;">No notices available.</p>';
        } else {
            noticesList.innerHTML = notices.slice(0, 5).map(n => `
                <div class="notice-item ${n.priority.toLowerCase()}">
                    <div class="notice-header">
                        <span class="notice-title">${n.title}</span>
                        <span class="notice-date">${n.date}</span>
                    </div>
                    <p class="notice-content">${n.content}</p>
                </div>
            `).join('');
        }
    }
}

// Close modal when clicking outside
document.getElementById('paymentModal')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('paymentModal')) {
        closePaymentModal();
    }
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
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
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations and styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .grade-badge { padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
    .grade-badge.grade-a { background: #e8f5e9; color: #2e7d32; }
    .grade-badge.grade-b { background: #fff3e0; color: #ef6c00; }
    .grade-badge.grade-c { background: #fff8e1; color: #f57c00; }
    .grade-badge.grade-f { background: #ffebee; color: #c62828; }
    
    .fee-status { padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .fee-status.paid { background: #e8f5e9; color: #2e7d32; }
    .fee-status.partial { background: #fff3e0; color: #ef6c00; }
    .fee-status.pending { background: #ffebee; color: #c62828; }
    
    .fee-status-badge { padding: 8px 15px; border-radius: 25px; font-size: 14px; font-weight: 600; }
    .fee-status-badge.paid { background: #4caf50; color: white; }
    .fee-status-badge.partial { background: #ff9800; color: white; }
    .fee-status-badge.pending { background: #f44336; color: white; }
    
    .attendance-status { padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .attendance-status.present { background: #e8f5e9; color: #2e7d32; }
    .attendance-status.absent { background: #ffebee; color: #c62828; }
    .attendance-status.late { background: #fff3e0; color: #ef6c00; }
    .attendance-status.leave { background: #e3f2fd; color: #1565c0; }
    
    .btn-download { background: #1a237e; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; font-size: 12px; }
    .btn-download:hover { background: #283593; }
    
    .notice-item { background: #f8f9fa; padding: 15px; border-radius: 10px; margin-bottom: 10px; border-left: 4px solid #1a237e; }
    .notice-item.high { border-left-color: #f44336; }
    .notice-item.medium { border-left-color: #ff9800; }
    .notice-item.low { border-left-color: #4caf50; }
    .notice-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .notice-title { font-weight: 600; color: #333; }
    .notice-date { font-size: 12px; color: #666; }
    .notice-content { font-size: 14px; color: #666; margin: 0; }
`;
document.head.appendChild(style);

// Mobile Menu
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

console.log('Parents Portal - Fully Functional');
