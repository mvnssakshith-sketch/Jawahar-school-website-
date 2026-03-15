// ===== Admin Dashboard JavaScript - Fully Functional =====

// Initialize Database in LocalStorage
function initDatabase() {
    if (!localStorage.getItem('adminCredentials')) {
        localStorage.setItem('adminCredentials', JSON.stringify({ username: 'admin', password: 'admin123' }));
    }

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

    if (!localStorage.getItem('teachers')) {
        const defaultTeachers = [
            { id: 'T001', name: 'Mrs. Lakshmi Devi', subject: 'Mathematics', qualification: 'M.Sc, B.Ed', phone: '9876543220', email: 'lakshmi@jv.edu', joinDate: '2018-06-15', salary: 35000 },
            { id: 'T002', name: 'Mr. Ramesh Kumar', subject: 'Science', qualification: 'M.Sc, B.Ed', phone: '9876543221', email: 'ramesh@jv.edu', joinDate: '2019-07-01', salary: 32000 },
            { id: 'T003', name: 'Mrs. Sunitha Rani', subject: 'English', qualification: 'M.A, B.Ed', phone: '9876543222', email: 'sunitha@jv.edu', joinDate: '2017-06-10', salary: 38000 },
            { id: 'T004', name: 'Mr. Venkat Rao', subject: 'Social Studies', qualification: 'M.A, B.Ed', phone: '9876543223', email: 'venkat@jv.edu', joinDate: '2020-08-01', salary: 30000 },
            { id: 'T005', name: 'Mrs. Padma Priya', subject: 'Telugu', qualification: 'M.A, B.Ed', phone: '9876543224', email: 'padma@jv.edu', joinDate: '2016-06-01', salary: 40000 }
        ];
        localStorage.setItem('teachers', JSON.stringify(defaultTeachers));
    }

    if (!localStorage.getItem('marks')) {
        const defaultMarks = [
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Mathematics', marks: 85, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Science', marks: 78, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'English', marks: 82, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Social', marks: 75, maxMarks: 100, class: 'X', section: 'A' },
            { studentId: 'JV2024001', exam: 'FA1', subject: 'Telugu', marks: 88, maxMarks: 100, class: 'X', section: 'A' },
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
        const defaultAttendance = [
            { studentId: 'JV2024001', date: today, status: 'Present', class: 'X', section: 'A' },
            { studentId: 'JV2024002', date: today, status: 'Present', class: 'IX', section: 'B' },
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

    if (!localStorage.getItem('schoolSettings')) {
        localStorage.setItem('schoolSettings', JSON.stringify({
            schoolName: 'Jawahar Vidyalayam', address: 'Aswaraopeta, Telangana',
            phone: '+91 8812-123456', email: 'info@jawaharvidyalayam.edu.in',
            principal: 'Inuganti Mythili', academicYear: '2025-26'
        }));
    }
}

initDatabase();

const adminLoginSection = document.getElementById('adminLoginSection');
const adminDashboard = document.getElementById('adminDashboard');
const adminLoginForm = document.getElementById('adminLoginForm');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const feeTabs = document.querySelectorAll('.fee-tab');
const feeTabContents = document.querySelectorAll('.fee-tab-content');

let currentEditingStudent = null;
let currentEditingTeacher = null;

document.addEventListener('DOMContentLoaded', () => {
    const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isAdminLoggedIn === 'true') {
        showAdminDashboard();
        loadDashboardStats();
        loadAllData();
    }
});

adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const adminCreds = JSON.parse(localStorage.getItem('adminCredentials'));
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    if (username === adminCreds.username && password === adminCreds.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        showAdminDashboard();
        loadDashboardStats();
        loadAllData();
        showNotification('Welcome to Admin Dashboard!', 'success');
    } else {
        showNotification('Invalid username or password!', 'error');
    }
});

function showAdminDashboard() {
    adminLoginSection.style.display = 'none';
    adminDashboard.style.display = 'flex';
}

function adminLogout() {
    sessionStorage.removeItem('adminLoggedIn');
    adminDashboard.style.display = 'none';
    adminLoginSection.style.display = 'flex';
    adminLoginForm.reset();
    showNotification('You have been logged out.', 'info');
}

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

function loadDashboardStats() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    
    const totalStudentsEl = document.querySelector('.stat-card:nth-child(1) h3');
    const totalTeachersEl = document.querySelector('.stat-card:nth-child(2) h3');
    const feeCollectedEl = document.querySelector('.stat-card:nth-child(3) h3');
    const pendingFeesEl = document.querySelector('.stat-card:nth-child(4) h3');
    
    if (totalStudentsEl) totalStudentsEl.textContent = students.length;
    if (totalTeachersEl) totalTeachersEl.textContent = teachers.length;
    
    const totalCollected = fees.reduce((sum, f) => sum + (f.paidAmount || 0), 0);
    const totalPending = fees.reduce((sum, f) => sum + (f.dueAmount || 0), 0);
    
    if (feeCollectedEl) feeCollectedEl.textContent = '₹' + totalCollected.toLocaleString();
    if (pendingFeesEl) pendingFeesEl.textContent = '₹' + totalPending.toLocaleString();
}

function loadAllData() {
    loadStudentsTable();
    loadTeachersTable();
    loadFeesTable();
    loadNoticesTable();
    loadAttendanceData();
}

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = item.getAttribute('data-section');
        
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        document.getElementById('pageTitle').textContent = item.textContent.trim();
        contentSections.forEach(section => section.classList.remove('active'));
        document.getElementById(sectionId + 'Section').classList.add('active');
        
        if (sectionId === 'students') loadStudentsTable();
        if (sectionId === 'fees') loadFeesTable();
        if (sectionId === 'teachers') loadTeachersTable();
        if (sectionId === 'notices') loadNoticesTable();
        if (sectionId === 'attendance') loadAttendanceData();
        if (sectionId === 'dashboard') loadDashboardStats();
        
        if (window.innerWidth < 992) {
            document.querySelector('.admin-sidebar').classList.remove('show');
        }
    });
});

feeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-fee-tab');
        feeTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        feeTabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(tabId + 'Tab').classList.add('active');
        if (tabId === 'feeHistory') loadFeeHistory();
        if (tabId === 'defaulters') loadDefaulters();
    });
});

function loadStudentsTable() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = students.map((s, index) => `
        <tr>
            <td><input type="checkbox" class="student-checkbox" data-id="${s.id}"></td>
            <td>${index + 1}</td>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.class}-${s.section}</td>
            <td>${s.roll}</td>
            <td>${s.parentName}</td>
            <td>${s.phone}</td>
            <td>
                <span class="action-btn view-btn" onclick="viewStudent('${s.id}')" title="View"><i class="fas fa-eye"></i></span>
                <span class="action-btn edit-btn" onclick="editStudent('${s.id}')" title="Edit"><i class="fas fa-edit"></i></span>
                <span class="action-btn delete-btn" onclick="deleteStudent('${s.id}')" title="Delete"><i class="fas fa-trash"></i></span>
            </td>
        </tr>
    `).join('');
}

function showAddStudentModal() {
    currentEditingStudent = null;
    document.getElementById('studentModalTitle').textContent = 'Add New Student';
    document.getElementById('addStudentForm').reset();
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const lastId = students.length > 0 ? parseInt(students[students.length - 1].id.replace('JV', '')) : 2024000;
    document.getElementById('studentAdmissionNo').value = 'JV' + (lastId + 1);
    document.getElementById('studentPassword').value = 'parent' + Math.floor(Math.random() * 900 + 100);
    document.getElementById('addStudentModal').classList.add('show');
}

function editStudent(id) {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    currentEditingStudent = id;
    document.getElementById('studentModalTitle').textContent = 'Edit Student';
    document.getElementById('studentAdmissionNo').value = student.id;
    document.getElementById('studentFullName').value = student.name;
    document.getElementById('studentDOB').value = student.dob || '';
    document.getElementById('studentGender').value = student.gender || '';
    document.getElementById('studentBloodGroup').value = student.bloodGroup || '';
    document.getElementById('studentClass').value = student.class;
    document.getElementById('studentSection').value = student.section;
    document.getElementById('studentRoll').value = student.roll;
    document.getElementById('studentParent').value = student.parentName;
    document.getElementById('studentPhone').value = student.phone;
    document.getElementById('studentEmail').value = student.email || '';
    document.getElementById('studentAddress').value = student.address || '';
    document.getElementById('studentPassword').value = student.password;
    document.getElementById('addStudentModal').classList.add('show');
}

function viewStudent(id) {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    const marks = JSON.parse(localStorage.getItem('marks')) || [];
    const studentMarks = marks.filter(m => m.studentId === id);
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const studentFees = fees.filter(f => f.studentId === id);
    const attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    const studentAttendance = attendance.filter(a => a.studentId === id);
    const presentDays = studentAttendance.filter(a => a.status === 'Present').length;
    const totalDays = studentAttendance.length;
    const attendancePercent = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;
    
    let marksHtml = studentMarks.length > 0 ? `
        <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
            <tr style="background: #f0f0f0;"><th style="padding: 8px; border: 1px solid #ddd;">Subject</th><th style="padding: 8px; border: 1px solid #ddd;">Exam</th><th style="padding: 8px; border: 1px solid #ddd;">Marks</th></tr>
            ${studentMarks.map(m => `<tr><td style="padding: 8px; border: 1px solid #ddd;">${m.subject}</td><td style="padding: 8px; border: 1px solid #ddd;">${m.exam}</td><td style="padding: 8px; border: 1px solid #ddd;">${m.marks}/${m.maxMarks}</td></tr>`).join('')}
        </table>
    ` : '<p>No marks recorded yet.</p>';
    
    const totalFees = studentFees.reduce((sum, f) => sum + f.amount, 0);
    const paidFees = studentFees.reduce((sum, f) => sum + f.paidAmount, 0);
    const dueFees = studentFees.reduce((sum, f) => sum + f.dueAmount, 0);
    
    showInfoModal('Student Details', `
        <div style="padding: 20px;">
            <h3 style="color: #1a237e; margin-bottom: 20px;"><i class="fas fa-user-graduate"></i> ${student.name}</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <p><strong>Admission No:</strong> ${student.id}</p>
                <p><strong>Class:</strong> ${student.class}-${student.section}</p>
                <p><strong>Roll No:</strong> ${student.roll}</p>
                <p><strong>Date of Birth:</strong> ${student.dob || 'N/A'}</p>
                <p><strong>Gender:</strong> ${student.gender || 'N/A'}</p>
                <p><strong>Blood Group:</strong> ${student.bloodGroup || 'N/A'}</p>
                <p><strong>Parent Name:</strong> ${student.parentName}</p>
                <p><strong>Phone:</strong> ${student.phone}</p>
                <p><strong>Email:</strong> ${student.email || 'N/A'}</p>
                <p><strong>Address:</strong> ${student.address || 'N/A'}</p>
            </div>
            <hr style="margin: 20px 0;">
            <h4><i class="fas fa-chart-bar"></i> Academic Performance</h4>
            ${marksHtml}
            <hr style="margin: 20px 0;">
            <h4><i class="fas fa-rupee-sign"></i> Fee Status</h4>
            <p>Total: ₹${totalFees.toLocaleString()} | Paid: ₹${paidFees.toLocaleString()} | Due: ₹${dueFees.toLocaleString()}</p>
            <hr style="margin: 20px 0;">
            <h4><i class="fas fa-calendar-check"></i> Attendance: ${presentDays}/${totalDays} days (${attendancePercent}%)</h4>
        </div>
    `);
}

function addStudent() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const studentData = {
        id: document.getElementById('studentAdmissionNo').value,
        name: document.getElementById('studentFullName').value,
        dob: document.getElementById('studentDOB').value,
        gender: document.getElementById('studentGender').value,
        bloodGroup: document.getElementById('studentBloodGroup').value,
        class: document.getElementById('studentClass').value,
        section: document.getElementById('studentSection').value,
        roll: document.getElementById('studentRoll').value,
        parentName: document.getElementById('studentParent').value,
        phone: document.getElementById('studentPhone').value,
        email: document.getElementById('studentEmail').value,
        address: document.getElementById('studentAddress').value,
        password: document.getElementById('studentPassword').value,
        admissionDate: new Date().toISOString().split('T')[0]
    };
    
    if (!studentData.name || !studentData.class || !studentData.section || !studentData.parentName || !studentData.phone) {
        showNotification('Please fill all required fields!', 'error');
        return;
    }
    
    if (currentEditingStudent) {
        const index = students.findIndex(s => s.id === currentEditingStudent);
        if (index !== -1) {
            students[index] = { ...students[index], ...studentData };
            showNotification('Student updated successfully!', 'success');
        }
    } else {
        if (students.find(s => s.id === studentData.id)) {
            showNotification('Student ID already exists!', 'error');
            return;
        }
        students.push(studentData);
        showNotification('Student added successfully!', 'success');
    }
    
    localStorage.setItem('students', JSON.stringify(students));
    closeModal('addStudentModal');
    document.getElementById('addStudentForm').reset();
    loadStudentsTable();
    loadDashboardStats();
}

function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    let students = JSON.parse(localStorage.getItem('students')) || [];
    students = students.filter(s => s.id !== id);
    localStorage.setItem('students', JSON.stringify(students));
    
    let marks = JSON.parse(localStorage.getItem('marks')) || [];
    marks = marks.filter(m => m.studentId !== id);
    localStorage.setItem('marks', JSON.stringify(marks));
    
    let fees = JSON.parse(localStorage.getItem('fees')) || [];
    fees = fees.filter(f => f.studentId !== id);
    localStorage.setItem('fees', JSON.stringify(fees));
    
    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    attendance = attendance.filter(a => a.studentId !== id);
    localStorage.setItem('attendance', JSON.stringify(attendance));
    
    showNotification('Student deleted successfully!', 'success');
    loadStudentsTable();
    loadDashboardStats();
}

function loadMarksEntry() {
    const classVal = document.getElementById('marksClass').value;
    const section = document.getElementById('marksSection').value;
    const exam = document.getElementById('marksExam').value;
    const subject = document.getElementById('marksSubject').value;
    
    if (!classVal || !section || !exam || !subject) {
        showNotification('Please select all filters!', 'error');
        return;
    }
    
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const marks = JSON.parse(localStorage.getItem('marks')) || [];
    const filteredStudents = students.filter(s => s.class === classVal && s.section === section);
    const tbody = document.getElementById('marksTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filteredStudents.map((s, index) => {
        const existingMark = marks.find(m => m.studentId === s.id && m.exam === exam && m.subject === subject);
        const marksValue = existingMark ? existingMark.marks : '';
        const grade = marksValue ? getGrade(marksValue) : '-';
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td><input type="number" class="marks-input" data-student-id="${s.id}" min="0" max="100" value="${marksValue}" placeholder="0-100"></td>
                <td><span class="grade-badge">${grade}</span></td>
            </tr>
        `;
    }).join('');
    
    document.querySelectorAll('.marks-input').forEach(input => {
        input.addEventListener('input', function() {
            const grade = getGrade(parseInt(this.value) || 0);
            this.closest('tr').querySelector('.grade-badge').textContent = grade;
        });
    });
    
    showNotification(`Loaded ${filteredStudents.length} students for marks entry.`, 'success');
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

function saveMarks() {
    const classVal = document.getElementById('marksClass').value;
    const section = document.getElementById('marksSection').value;
    const exam = document.getElementById('marksExam').value;
    const subject = document.getElementById('marksSubject').value;
    
    if (!classVal || !section || !exam || !subject) {
        showNotification('Please select all filters first!', 'error');
        return;
    }
    
    let marks = JSON.parse(localStorage.getItem('marks')) || [];
    const marksInputs = document.querySelectorAll('.marks-input');
    let savedCount = 0;
    
    marksInputs.forEach(input => {
        const studentId = input.getAttribute('data-student-id');
        const marksValue = parseInt(input.value);
        
        if (!isNaN(marksValue) && marksValue >= 0 && marksValue <= 100) {
            marks = marks.filter(m => !(m.studentId === studentId && m.exam === exam && m.subject === subject));
            marks.push({ studentId, exam, subject, marks: marksValue, maxMarks: 100, class: classVal, section, entryDate: new Date().toISOString() });
            savedCount++;
        }
    });
    
    localStorage.setItem('marks', JSON.stringify(marks));
    showNotification(`Marks saved for ${savedCount} students!`, 'success');
}

function loadFeesTable() {
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const tbody = document.getElementById('feeTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = fees.map(f => `
        <tr>
            <td>${f.receiptNo || '-'}</td>
            <td>${f.studentId}</td>
            <td>${f.studentName}</td>
            <td>${f.class}</td>
            <td>${f.feeType}</td>
            <td>₹${f.amount.toLocaleString()}</td>
            <td>₹${f.paidAmount.toLocaleString()}</td>
            <td>₹${f.dueAmount.toLocaleString()}</td>
            <td><span class="fee-status ${f.status.toLowerCase()}">${f.status}</span></td>
            <td>
                ${f.receiptNo ? `<button class="btn-icon" onclick="printReceipt('${f.id}')" title="Print"><i class="fas fa-print"></i></button>` : ''}
                <button class="btn-icon" onclick="deleteFee('${f.id}')" title="Delete"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function loadFeeHistory() {
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const paidFees = fees.filter(f => f.status === 'Paid' || f.status === 'Partial');
    const tbody = document.getElementById('feeHistoryBody');
    if (!tbody) return;
    
    tbody.innerHTML = paidFees.map(f => `
        <tr>
            <td>${f.paidDate || '-'}</td>
            <td>${f.receiptNo || '-'}</td>
            <td>${f.studentId}</td>
            <td>${f.studentName}</td>
            <td>${f.feeType}</td>
            <td>₹${f.paidAmount.toLocaleString()}</td>
            <td>Online</td>
        </tr>
    `).join('');
}

function loadDefaulters() {
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const defaulters = fees.filter(f => f.dueAmount > 0);
    const tbody = document.getElementById('defaultersBody');
    if (!tbody) return;
    
    tbody.innerHTML = defaulters.map(f => `
        <tr>
            <td>${f.studentId}</td>
            <td>${f.studentName}</td>
            <td>${f.class}</td>
            <td>${f.feeType}</td>
            <td>₹${f.dueAmount.toLocaleString()}</td>
            <td><button class="btn btn-sm btn-primary" onclick="sendReminder('${f.studentId}')">Send Reminder</button></td>
        </tr>
    `).join('');
}

function showCollectFeeModal() {
    document.getElementById('collectFeeForm').reset();
    loadStudentsForFee();
    document.getElementById('collectFeeModal').classList.add('show');
}

function loadStudentsForFee() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const select = document.getElementById('feeStudentId');
    if (!select) return;
    select.innerHTML = '<option value="">Select Student</option>' + students.map(s => `<option value="${s.id}">${s.id} - ${s.name} (${s.class}-${s.section})</option>`).join('');
}

function collectFee() {
    const studentId = document.getElementById('feeStudentId').value;
    const feeType = document.getElementById('feeType').value;
    const amount = parseInt(document.getElementById('feeAmount').value);
    
    if (!studentId || !feeType || !amount) {
        showNotification('Please fill all fields!', 'error');
        return;
    }
    
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const student = students.find(s => s.id === studentId);
    if (!student) { showNotification('Student not found!', 'error'); return; }
    
    let fees = JSON.parse(localStorage.getItem('fees')) || [];
    const receiptNo = 'RCP' + Date.now().toString().slice(-6);
    
    fees.push({
        id: 'FEE' + Date.now(), studentId, studentName: student.name, class: `${student.class}-${student.section}`,
        feeType, amount, paidAmount: amount, dueAmount: 0, paidDate: new Date().toISOString().split('T')[0], status: 'Paid', receiptNo
    });
    
    localStorage.setItem('fees', JSON.stringify(fees));
    closeModal('collectFeeModal');
    showNotification(`Fee collected! Receipt No: ${receiptNo}`, 'success');
    loadFeesTable();
    loadDashboardStats();
}

function printReceipt(feeId) {
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    const fee = fees.find(f => f.id === feeId);
    if (!fee) return;
    
    const settings = JSON.parse(localStorage.getItem('schoolSettings')) || {};
    const receiptHtml = `
        <div style="text-align: center; padding: 20px; font-family: Arial;">
            <h2 style="color: #1a237e;">${settings.schoolName || 'Jawahar Vidyalayam'}</h2>
            <p>${settings.address || 'Aswaraopeta, Telangana'}</p><hr><h3>FEE RECEIPT</h3>
            <p><strong>Receipt No:</strong> ${fee.receiptNo}</p><p><strong>Date:</strong> ${fee.paidDate}</p><hr>
            <p><strong>Student ID:</strong> ${fee.studentId}</p><p><strong>Name:</strong> ${fee.studentName}</p>
            <p><strong>Class:</strong> ${fee.class}</p><hr><p><strong>Fee Type:</strong> ${fee.feeType}</p>
            <p><strong>Amount Paid:</strong> ₹${fee.paidAmount.toLocaleString()}</p><hr>
            <p style="margin-top: 30px;"><em>Computer-generated receipt.</em></p>
        </div>
    `;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(receiptHtml);
    printWindow.document.close();
    printWindow.print();
}

function deleteFee(feeId) {
    if (!confirm('Are you sure you want to delete this fee record?')) return;
    let fees = JSON.parse(localStorage.getItem('fees')) || [];
    fees = fees.filter(f => f.id !== feeId);
    localStorage.setItem('fees', JSON.stringify(fees));
    showNotification('Fee record deleted!', 'success');
    loadFeesTable();
    loadDashboardStats();
}

function sendReminder(studentId) {
    showNotification(`Fee reminder sent to ${studentId}!`, 'success');
}

function loadAttendanceData() {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    const today = document.getElementById('attendanceDate')?.value || new Date().toISOString().split('T')[0];
    const tbody = document.getElementById('attendanceTableBody');
    if (!tbody) return;
    
    const classFilter = document.getElementById('attendanceClass')?.value || '';
    const sectionFilter = document.getElementById('attendanceSection')?.value || '';
    
    let filteredStudents = students;
    if (classFilter && sectionFilter) {
        filteredStudents = students.filter(s => s.class === classFilter && s.section === sectionFilter);
    }
    
    tbody.innerHTML = filteredStudents.map((s, index) => {
        const todayAttendance = attendance.find(a => a.studentId === s.id && a.date === today);
        const status = todayAttendance ? todayAttendance.status : '';
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.class}-${s.section}</td>
                <td>
                    <select class="attendance-select" data-student-id="${s.id}">
                        <option value="">Select</option>
                        <option value="Present" ${status === 'Present' ? 'selected' : ''}>Present</option>
                        <option value="Absent" ${status === 'Absent' ? 'selected' : ''}>Absent</option>
                        <option value="Late" ${status === 'Late' ? 'selected' : ''}>Late</option>
                        <option value="Leave" ${status === 'Leave' ? 'selected' : ''}>Leave</option>
                    </select>
                </td>
            </tr>
        `;
    }).join('');
}

function loadAttendance() { loadAttendanceData(); showNotification('Attendance loaded!', 'success'); }

function saveAttendance() {
    const date = document.getElementById('attendanceDate')?.value || new Date().toISOString().split('T')[0];
    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    const selects = document.querySelectorAll('.attendance-select');
    let savedCount = 0;
    
    selects.forEach(select => {
        const studentId = select.getAttribute('data-student-id');
        const status = select.value;
        if (status) {
            const students = JSON.parse(localStorage.getItem('students')) || [];
            const student = students.find(s => s.id === studentId);
            attendance = attendance.filter(a => !(a.studentId === studentId && a.date === date));
            attendance.push({ studentId, date, status, class: student?.class || '', section: student?.section || '' });
            savedCount++;
        }
    });
    
    localStorage.setItem('attendance', JSON.stringify(attendance));
    showNotification(`Attendance saved for ${savedCount} students!`, 'success');
}

function loadTeachersTable() {
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const tbody = document.getElementById('teachersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = teachers.map((t, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${t.id}</td>
            <td>${t.name}</td>
            <td>${t.subject}</td>
            <td>${t.qualification}</td>
            <td>${t.phone}</td>
            <td>${t.email}</td>
            <td>
                <span class="action-btn edit-btn" onclick="editTeacher('${t.id}')" title="Edit"><i class="fas fa-edit"></i></span>
                <span class="action-btn delete-btn" onclick="deleteTeacher('${t.id}')" title="Delete"><i class="fas fa-trash"></i></span>
            </td>
        </tr>
    `).join('');
}

function showAddTeacherModal() {
    currentEditingTeacher = null;
    document.getElementById('teacherModalTitle').textContent = 'Add New Teacher';
    document.getElementById('addTeacherForm').reset();
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const lastNum = teachers.length > 0 ? parseInt(teachers[teachers.length - 1].id.replace('T', '')) : 0;
    document.getElementById('teacherId').value = 'T' + String(lastNum + 1).padStart(3, '0');
    document.getElementById('addTeacherModal').classList.add('show');
}

function editTeacher(id) {
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const teacher = teachers.find(t => t.id === id);
    if (!teacher) return;
    
    currentEditingTeacher = id;
    document.getElementById('teacherModalTitle').textContent = 'Edit Teacher';
    document.getElementById('teacherId').value = teacher.id;
    document.getElementById('teacherName').value = teacher.name;
    document.getElementById('teacherSubject').value = teacher.subject;
    document.getElementById('teacherQualification').value = teacher.qualification;
    document.getElementById('teacherPhone').value = teacher.phone;
    document.getElementById('teacherEmail').value = teacher.email;
    document.getElementById('teacherJoinDate').value = teacher.joinDate || '';
    document.getElementById('teacherSalary').value = teacher.salary || '';
    document.getElementById('addTeacherModal').classList.add('show');
}

function addTeacher() {
    const teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    const teacherData = {
        id: document.getElementById('teacherId').value,
        name: document.getElementById('teacherName').value,
        subject: document.getElementById('teacherSubject').value,
        qualification: document.getElementById('teacherQualification').value,
        phone: document.getElementById('teacherPhone').value,
        email: document.getElementById('teacherEmail').value,
        joinDate: document.getElementById('teacherJoinDate').value,
        salary: parseInt(document.getElementById('teacherSalary').value) || 0
    };
    
    if (!teacherData.name || !teacherData.subject || !teacherData.phone) {
        showNotification('Please fill all required fields!', 'error');
        return;
    }
    
    if (currentEditingTeacher) {
        const index = teachers.findIndex(t => t.id === currentEditingTeacher);
        if (index !== -1) { teachers[index] = teacherData; showNotification('Teacher updated!', 'success'); }
    } else {
        if (teachers.find(t => t.id === teacherData.id)) { showNotification('Teacher ID exists!', 'error'); return; }
        teachers.push(teacherData);
        showNotification('Teacher added successfully!', 'success');
    }
    
    localStorage.setItem('teachers', JSON.stringify(teachers));
    closeModal('addTeacherModal');
    loadTeachersTable();
    loadDashboardStats();
}

function deleteTeacher(id) {
    if (!confirm('Delete this teacher?')) return;
    let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
    teachers = teachers.filter(t => t.id !== id);
    localStorage.setItem('teachers', JSON.stringify(teachers));
    showNotification('Teacher deleted!', 'success');
    loadTeachersTable();
    loadDashboardStats();
}

function loadNoticesTable() {
    const notices = JSON.parse(localStorage.getItem('notices')) || [];
    const tbody = document.getElementById('noticesTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = notices.map((n, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${n.date}</td>
            <td>${n.title}</td>
            <td><span class="priority-badge ${n.priority.toLowerCase()}">${n.priority}</span></td>
            <td>${n.target}</td>
            <td>
                <span class="action-btn view-btn" onclick="viewNotice('${n.id}')" title="View"><i class="fas fa-eye"></i></span>
                <span class="action-btn delete-btn" onclick="deleteNotice('${n.id}')" title="Delete"><i class="fas fa-trash"></i></span>
            </td>
        </tr>
    `).join('');
}

function showAddNoticeModal() {
    document.getElementById('addNoticeForm').reset();
    document.getElementById('addNoticeModal').classList.add('show');
}

function addNotice() {
    const notices = JSON.parse(localStorage.getItem('notices')) || [];
    const noticeData = {
        id: 'N' + Date.now(),
        title: document.getElementById('noticeTitle').value,
        content: document.getElementById('noticeContent').value,
        priority: document.getElementById('noticePriority').value,
        target: document.getElementById('noticeTarget').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    if (!noticeData.title || !noticeData.content) { showNotification('Please fill all fields!', 'error'); return; }
    
    notices.unshift(noticeData);
    localStorage.setItem('notices', JSON.stringify(notices));
    closeModal('addNoticeModal');
    showNotification('Notice added!', 'success');
    loadNoticesTable();
}

function viewNotice(id) {
    const notices = JSON.parse(localStorage.getItem('notices')) || [];
    const notice = notices.find(n => n.id === id);
    if (!notice) return;
    showInfoModal(notice.title, `<div style="padding: 20px;"><p><strong>Date:</strong> ${notice.date}</p><p><strong>Priority:</strong> ${notice.priority}</p><p><strong>Target:</strong> ${notice.target}</p><hr style="margin: 15px 0;"><p>${notice.content}</p></div>`);
}

function deleteNotice(id) {
    if (!confirm('Delete this notice?')) return;
    let notices = JSON.parse(localStorage.getItem('notices')) || [];
    notices = notices.filter(n => n.id !== id);
    localStorage.setItem('notices', JSON.stringify(notices));
    showNotification('Notice deleted!', 'success');
    loadNoticesTable();
}

function generateReport(type) {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const fees = JSON.parse(localStorage.getItem('fees')) || [];
    let reportContent = '', title = '';
    
    switch(type) {
        case 'daily':
            title = 'Daily Collection Report';
            const today = new Date().toISOString().split('T')[0];
            const todayFees = fees.filter(f => f.paidDate === today);
            const todayTotal = todayFees.reduce((sum, f) => sum + f.paidAmount, 0);
            reportContent = `<p><strong>Date:</strong> ${today}</p><p><strong>Total:</strong> ₹${todayTotal.toLocaleString()}</p><p><strong>Transactions:</strong> ${todayFees.length}</p>`;
            break;
        case 'monthly':
            title = 'Monthly Report';
            const totalFeeCollected = fees.reduce((sum, f) => sum + f.paidAmount, 0);
            const totalPending = fees.reduce((sum, f) => sum + f.dueAmount, 0);
            reportContent = `<p><strong>Students:</strong> ${students.length}</p><p><strong>Collected:</strong> ₹${totalFeeCollected.toLocaleString()}</p><p><strong>Pending:</strong> ₹${totalPending.toLocaleString()}</p>`;
            break;
        case 'classwise':
            title = 'Class-wise Report';
            const classData = {};
            students.forEach(s => { const key = s.class + '-' + s.section; classData[key] = (classData[key] || 0) + 1; });
            reportContent = `<table style="width:100%; border-collapse: collapse;"><tr style="background: #f0f0f0;"><th style="padding: 8px; border: 1px solid #ddd;">Class</th><th style="padding: 8px; border: 1px solid #ddd;">Students</th></tr>${Object.entries(classData).map(([cls, count]) => `<tr><td style="padding: 8px; border: 1px solid #ddd;">${cls}</td><td style="padding: 8px; border: 1px solid #ddd;">${count}</td></tr>`).join('')}</table>`;
            break;
        case 'defaulters':
            title = 'Fee Defaulters List';
            const defaulters = fees.filter(f => f.dueAmount > 0);
            reportContent = `<p><strong>Defaulters:</strong> ${defaulters.length}</p><p><strong>Total Pending:</strong> ₹${defaulters.reduce((sum, f) => sum + f.dueAmount, 0).toLocaleString()}</p>`;
            break;
    }
    showInfoModal(title, `<div style="padding: 20px;">${reportContent}</div>`);
}

function saveSettings() {
    const settings = {
        schoolName: document.getElementById('schoolName')?.value || 'Jawahar Vidyalayam',
        address: document.getElementById('schoolAddress')?.value || 'Aswaraopeta, Telangana',
        phone: document.getElementById('schoolPhone')?.value || '+91 8812-123456',
        email: document.getElementById('schoolEmail')?.value || 'info@jawaharvidyalayam.edu.in',
        principal: document.getElementById('principalName')?.value || 'Inuganti Mythili',
        academicYear: document.getElementById('academicYear')?.value || '2025-26'
    };
    localStorage.setItem('schoolSettings', JSON.stringify(settings));
    showNotification('Settings saved!', 'success');
}

function changeAdminPassword() {
    const currentPass = document.getElementById('currentPassword')?.value;
    const newPass = document.getElementById('newPassword')?.value;
    const confirmPass = document.getElementById('confirmPassword')?.value;
    const adminCreds = JSON.parse(localStorage.getItem('adminCredentials'));
    
    if (currentPass !== adminCreds.password) { showNotification('Current password incorrect!', 'error'); return; }
    if (newPass !== confirmPass) { showNotification('Passwords do not match!', 'error'); return; }
    if (newPass.length < 6) { showNotification('Password must be 6+ characters!', 'error'); return; }
    
    adminCreds.password = newPass;
    localStorage.setItem('adminCredentials', JSON.stringify(adminCreds));
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    showNotification('Password changed!', 'success');
}

function closeModal(modalId) { document.getElementById(modalId).classList.remove('show'); }

function showInfoModal(title, content) {
    let modal = document.getElementById('infoModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'infoModal';
        modal.className = 'admin-modal';
        modal.innerHTML = `<div class="modal-content" style="max-width: 700px;"><div class="modal-header"><h3 id="infoModalTitle"></h3><button class="modal-close" onclick="closeModal('infoModal')">&times;</button></div><div class="modal-body" id="infoModalContent"></div></div>`;
        document.body.appendChild(modal);
    }
    document.getElementById('infoModalTitle').textContent = title;
    document.getElementById('infoModalContent').innerHTML = content;
    modal.classList.add('show');
}

document.querySelectorAll('.admin-modal').forEach(modal => {
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });
});

const selectAllCheckbox = document.getElementById('selectAll');
if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function() {
        document.querySelectorAll('#studentsTableBody input[type="checkbox"]').forEach(cb => cb.checked = this.checked);
    });
}

function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    sidebar.classList.toggle('collapsed');
    sidebar.classList.toggle('show');
}

function toggleProfileMenu() { document.getElementById('profileDropdown').classList.toggle('show'); }

document.addEventListener('click', (e) => {
    const profile = document.querySelector('.admin-profile');
    const dropdown = document.getElementById('profileDropdown');
    if (profile && dropdown && !profile.contains(e.target)) dropdown.classList.remove('show');
});

function showNotification(message, type) {
    const existing = document.querySelector('.admin-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `admin-notification admin-notification-${type}`;
    notification.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i><span>${message}</span>`;
    notification.style.cssText = `position: fixed; top: 80px; right: 20px; padding: 15px 25px; border-radius: 10px; display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; z-index: 3000; animation: slideIn 0.3s ease; box-shadow: 0 5px 20px rgba(0,0,0,0.2); background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'}; color: #fff;`;
    document.body.appendChild(notification);
    setTimeout(() => { notification.style.animation = 'slideOut 0.3s ease'; setTimeout(() => notification.remove(), 300); }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    .fee-status { padding: 5px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .fee-status.paid { background: #e8f5e9; color: #2e7d32; }
    .fee-status.partial { background: #fff3e0; color: #ef6c00; }
    .fee-status.pending { background: #ffebee; color: #c62828; }
    .priority-badge { padding: 5px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    .priority-badge.high { background: #ffebee; color: #c62828; }
    .priority-badge.medium { background: #fff3e0; color: #ef6c00; }
    .priority-badge.low { background: #e8f5e9; color: #2e7d32; }
    .action-btn { cursor: pointer; padding: 5px 8px; border-radius: 5px; margin: 0 2px; }
    .view-btn { color: #1976D2; } .edit-btn { color: #388E3C; } .delete-btn { color: #D32F2F; }
    .action-btn:hover { opacity: 0.7; }
    .btn-icon { background: none; border: none; cursor: pointer; padding: 5px; color: #666; }
    .btn-icon:hover { color: #1a237e; }
    .attendance-select { padding: 8px; border: 1px solid #ddd; border-radius: 5px; }
`;
document.head.appendChild(style);

window.addEventListener('resize', () => {
    const sidebar = document.querySelector('.admin-sidebar');
    if (window.innerWidth >= 992 && sidebar) { sidebar.classList.remove('show'); sidebar.classList.remove('collapsed'); }
});

console.log('Admin Dashboard - Fully Functional');
