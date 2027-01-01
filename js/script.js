console.log("SchoolConnect JavaScript is connected!");
// REGISTRATION FORM - ROLE SELECTION
// PASSWORD HASHING
async function hashPassword(password) {

    const encoder = new TextEncoder();
    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray.map(function(byte) {
        return byte.toString(16).padStart(2, "0");
    }).join("");
}
// Get the role selection dropdown
const roleSelect = document.getElementById("register-role");

// Get the three role information sections
const parentInformation = document.getElementById("parent-information");
const teacherInformation = document.getElementById("teacher-information");
const studentInformation = document.getElementById("student-information");

if (roleSelect) {
function showRoleInformation() {

    // Hide all three information sections first
    parentInformation.style.display = "none";
    teacherInformation.style.display = "none";
    studentInformation.style.display = "none";

    // Show the section that matches the selected role
    if (roleSelect.value === "parent") {
        parentInformation.style.display = "block";
    } 
    else if (roleSelect.value === "teacher") {
        teacherInformation.style.display = "block";
    } 
    else if (roleSelect.value === "student") {
        studentInformation.style.display = "block";
    }

}
roleSelect.addEventListener("change", showRoleInformation);

}

// REGISTRATION FORM - PASSWORD VALIDATION

const registrationForm = document.getElementById("registration-form");
const registerPassword = document.getElementById("register-password");
const confirmPassword = document.getElementById("confirm-password");
const registrationMessage = document.getElementById("registration-message");

// REGISTRATION FORM - COMBINED VALIDATION

if (registrationForm) {

   registrationForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        // Check passwords
        if (registerPassword.value !== confirmPassword.value) {

            registrationMessage.textContent = "Passwords do not match. Please try again.";
            registrationMessage.style.color = "var(--danger-color)";
            return;

        }

        // Check role-specific information
        const selectedRole = roleSelect.value;

        let roleInformationComplete = true;

        if (selectedRole === "parent") {

            if (
                document.getElementById("parent-school").value.trim() === "" ||
                document.getElementById("child-name").value.trim() === "" ||
                document.getElementById("parent-student-id").value.trim() === "" ||
                document.getElementById("relationship").value === ""
            ) {
                roleInformationComplete = false;
            }

        } else if (selectedRole === "teacher") {

            if (
                document.getElementById("teacher-school").value.trim() === "" ||
                document.getElementById("teacher-id").value.trim() === "" ||
                document.getElementById("subject").value.trim() === "" ||
                document.getElementById("teacher-class").value.trim() === ""
            ) {
                roleInformationComplete = false;
            }

        } else if (selectedRole === "student") {

            if (
                document.getElementById("student-school").value.trim() === "" ||
                document.getElementById("student-id").value.trim() === "" ||
                document.getElementById("student-grade").value === "" ||
                document.getElementById("student-class").value.trim() === ""
            ) {
                roleInformationComplete = false;
            }

        }

        // Show result
        if (!roleInformationComplete) {

            registrationMessage.textContent = "Please complete all the required information for your selected role.";
            registrationMessage.style.color = "var(--danger-color)";
            return;

        }

    // Create a registration record
const userRecord = {
    fullName: document.getElementById("fullname").value.trim(),
    email: document.getElementById("register-email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    role: selectedRole,
    passwordHash: await hashPassword(registerPassword.value)
};

// Add information based on the selected role
if (selectedRole === "parent") {

    userRecord.school = document.getElementById("parent-school").value.trim();
    userRecord.childName = document.getElementById("child-name").value.trim();
    userRecord.studentID = document.getElementById("parent-student-id").value.trim();
    userRecord.relationship = document.getElementById("relationship").value;

} else if (selectedRole === "teacher") {

    userRecord.school = document.getElementById("teacher-school").value.trim();
    userRecord.teacherID = document.getElementById("teacher-id").value.trim();
    userRecord.subject = document.getElementById("subject").value.trim();
    userRecord.assignedClass = document.getElementById("teacher-class").value.trim();

} else if (selectedRole === "student") {

    userRecord.school = document.getElementById("student-school").value.trim();
    userRecord.studentID = document.getElementById("student-id").value.trim();
    userRecord.grade = document.getElementById("student-grade").value;
    userRecord.studentClass = document.getElementById("student-class").value.trim();

}

// Get previously registered users
let registeredUsers = JSON.parse(
    localStorage.getItem("registeredUsers")
) || [];

// Add the new user
registeredUsers.push(userRecord);

// Save registration information
localStorage.setItem(
    "registeredUsers",
    JSON.stringify(registeredUsers)
);

// NOTIFY ADMIN ABOUT NEW REGISTRATION

const adminNotifications = JSON.parse(
    localStorage.getItem("notifications") || "[]"
);

adminNotifications.push({
    role: "admin",
    message: "New " + userRecord.role + " registration: " + userRecord.fullName,
    date: new Date().toLocaleString()
});

localStorage.setItem(
    "notifications",
    JSON.stringify(adminNotifications)
);

registrationMessage.textContent = "Registration information saved successfully!";
registrationMessage.style.color = "var(--success-color)";

    });

}

// PASSWORD VISIBILITY

const loginPassword = document.getElementById("login-password");

const toggleLoginPassword = document.getElementById("toggle-login-password");

const toggleRegisterPassword = document.getElementById("toggle-register-password");

function togglePasswordVisibility(passwordInput, toggleButton) {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        toggleButton.textContent = "Hide Password";

    } else {

        passwordInput.type = "password";

        toggleButton.textContent = "Show Password";

    }

}

if (toggleLoginPassword) {

    toggleLoginPassword.addEventListener("click", function() {

        togglePasswordVisibility(loginPassword, toggleLoginPassword);

    });

}

if (toggleRegisterPassword) {

    toggleRegisterPassword.addEventListener("click", function() {

        togglePasswordVisibility(registerPassword, toggleRegisterPassword);

    });

}

// LOGIN FORM - VALIDATION

const loginForm = document.getElementById("login-form");

const loginEmail = document.getElementById("login-email");

const loginMessage = document.getElementById("login-message");

const loginRole = document.getElementById("login-role");

const loginIDGroup = document.getElementById("login-id-group");
const loginIDLabel = document.getElementById("login-id-label");
const loginUserID = document.getElementById("login-user-id");

if (loginRole && loginIDGroup && loginIDLabel) {

    loginRole.addEventListener("change", function() {

        if (loginRole.value === "student") {
            loginIDGroup.style.display = "block";
            loginIDLabel.textContent = "Student ID:";

        } else if (loginRole.value === "parent") {
            loginIDGroup.style.display = "block";
            loginIDLabel.textContent = "Child's Student ID:";

        } else if (loginRole.value === "teacher") {
            loginIDGroup.style.display = "block";
            loginIDLabel.textContent = "Teacher ID:";

        } else {
            loginIDGroup.style.display = "none";
            loginUserID.value = "";
        }

    });

}


if (loginForm) {

   loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = loginEmail.value.trim();
        const password = loginPassword.value.trim();
        const role = loginRole.value;
        const enteredID = loginUserID ? loginUserID.value.trim() : "";

        // Check required fields
        if (email === "" || password === "" || role === "") {
            loginMessage.textContent = "Please complete all login fields.";
            loginMessage.style.color = "var(--danger-color)";
            return;
        }

        // Parent, student and teacher must enter an ID
        if (
            (role === "parent" || role === "student" || role === "teacher") &&
            enteredID === ""
        ) {
            loginMessage.textContent = "Please enter your ID.";
            loginMessage.style.color = "var(--danger-color)";
            return;
        }

        // Get registered accounts
        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers")
        ) || [];

        const enteredPasswordHash = await hashPassword(password);

        // Find the matching account
       // Demo administrator account
const adminEmail = "admin@gmail.com";
const adminPassword = "admin";

// Find the matching account
let loggedInUser;

if (role === "admin") {

    if (
        email === adminEmail &&
        enteredPasswordHash === await hashPassword(adminPassword)
    ) {
        loggedInUser = {
            fullName: "School Administrator",
            email: adminEmail,
            role: "admin",
            passwordHash: enteredPasswordHash
        };
    }

} else {

    loggedInUser = registeredUsers.find(function(user) {

        if (
            user.email !== email ||
            user.role !== role ||
            user.passwordHash !== enteredPasswordHash
        ) {
            return false;
        }

        if (role === "student" || role === "parent") {
            return user.studentID === enteredID;
        }

        if (role === "teacher") {
            return user.teacherID === enteredID;
        }

        return false;
    });
}
        // Check whether an account was found
      if (!loggedInUser) {

            loginMessage.textContent =
                "No matching account found. Check your email, role and ID.";

            loginMessage.style.color = "var(--danger-color)";
            return;
        }

        // Save the logged-in user's information
        localStorage.setItem("userRole", role);

        if (loggedInUser) {
            localStorage.setItem(
                "currentUser",
                JSON.stringify(loggedInUser)
            );
        }

        loginMessage.textContent =
            "Login successful! Redirecting to dashboard...";

        loginMessage.style.color = "var(--success-color)";

        window.location.href = "dashboard.html";

    });

}


// REMEMBER ME

const rememberMe = document.getElementById("remember-me");

if (rememberMe) {

    rememberMe.addEventListener("change", function() {

        if (rememberMe.checked) {

            console.log("Remember Me is selected.");

        } else {

            console.log("Remember Me is not selected.");

        }

    });

}

// CLEAR REGISTRATION MESSAGE WHEN USER EDITS FORM

if (registrationForm) {

    registrationForm.addEventListener("input", function() {

        registrationMessage.textContent = "";

    });

}

// CLEAR LOGIN MESSAGE WHEN USER EDITS FORM

if (loginForm) {

    loginForm.addEventListener("input", function() {

        loginMessage.textContent = "";

    });

}

// ROLE-BASED DASHBOARD DISPLAY

const parentDashboard = document.getElementById("parent-dashboard");
const teacherDashboard = document.getElementById("teacher-dashboard");
const studentDashboard = document.getElementById("student-dashboard");
const adminDashboard = document.getElementById("admin-dashboard");

function showDashboard(role) {

     // Check whether dashboard sections exist on this page
    if (
        !parentDashboard ||
        !teacherDashboard ||
        !studentDashboard ||
        !adminDashboard
    ) {
        return;
    }

    // Hide all dashboards first
    parentDashboard.style.display = "none";
    teacherDashboard.style.display = "none";
    studentDashboard.style.display = "none";
    adminDashboard.style.display = "none";

    // Show the dashboard matching the selected role
    if (role === "parent") {
        parentDashboard.style.display = "block";
    }
    else if (role === "teacher") {
        teacherDashboard.style.display = "block";
    }
    else if (role === "student") {
        studentDashboard.style.display = "block";
    }
    else if (role === "admin") {
        adminDashboard.style.display = "block";
    }

}

// GET THE SAVED ROLE AND DISPLAY THE CORRECT DASHBOARD

const savedRole = localStorage.getItem("userRole");

if (savedRole) {
    showDashboard(savedRole);

    if (savedRole === "admin") {
        displayAdminRecords();
        displayAdminTeacherVerification();
        displayAdminParentVerification();
        displayAdminParentIssues();
    }
}

// LOGOUT FUNCTIONALITY

const logoutLink = document.getElementById("logout-link");

if (logoutLink) {

    logoutLink.addEventListener("click", function() {

        localStorage.removeItem("userRole");
        localStorage.removeItem("currentUser");

    });

}


 
// TEACHER ATTENDANCE MANAGEMENT

const attendanceForm = document.getElementById("attendance-form");
const attendanceMessage = document.getElementById("attendance-message");

if (attendanceForm) {

    attendanceForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get logged-in teacher
        const currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );

        if (!currentUser || currentUser.role !== "teacher") {
            attendanceMessage.textContent = "Please log in as a teacher.";
            attendanceMessage.style.color = "var(--danger-color)";
            return;
        }

        // Collect attendance information
        const selectedClass = document.getElementById("attendance-class").value;
        const selectedSubject = document.getElementById("attendance-subject").value;
        const selectedDate = document.getElementById("attendance-date").value;

        const studentID = document.getElementById("attendance-student-id").value.trim();
        const studentName = document.getElementById("attendance-student-name").value.trim();
        const status = document.getElementById("attendance-status").value;

        // Check required information
        if (!selectedDate || !studentID || !studentName) {
            attendanceMessage.textContent = "Please complete all attendance fields.";
            attendanceMessage.style.color = "var(--danger-color)";
            return;
        }

        // Check that the student is registered
        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        const studentRecord = registeredUsers.find(function(user) {
            return user.role === "student" &&
                user.studentID.toLowerCase() === studentID.toLowerCase();
        });

        if (!studentRecord) {
            attendanceMessage.textContent = "Student ID not found. Check the ID and try again.";
            attendanceMessage.style.color = "var(--danger-color)";
            return;
        }

        // Check that the student belongs to this teacher's class
        if (studentRecord.studentClass !== currentUser.assignedClass) {
            attendanceMessage.textContent = "This student does not belong to your assigned class.";
            attendanceMessage.style.color = "var(--danger-color)";
            return;
        }

        // Create attendance record using registered student details
        const attendanceRecord = {
            class: currentUser.assignedClass,
            subject: currentUser.subject,
            date: selectedDate,
            studentID: studentRecord.studentID,
            studentName: studentRecord.fullName,
            teacherName: currentUser.fullName,
            status: status
        };

        // Get previously saved attendance records
        let attendanceRecords = JSON.parse(
            localStorage.getItem("attendanceRecords") || "[]"
        );

        // Add the new record
        attendanceRecords.push(attendanceRecord);

        // Save attendance records
        localStorage.setItem(
            "attendanceRecords",
            JSON.stringify(attendanceRecords)
        );

        attendanceMessage.textContent = "Attendance saved successfully!";
        attendanceMessage.style.color = "var(--success-color)";

        // Clear the student fields after saving
        document.getElementById("attendance-student-id").value = "";
        document.getElementById("attendance-student-name").value = "";

    });

}


// =========================================
// TEACHER ASSESSMENT MANAGEMENT
// =========================================

const assessmentForm = document.getElementById("assessment-form");
const assessmentMessage = document.getElementById("assessment-message");

if (assessmentForm) {

    // Get the mark input and grade display
    const assessmentMark = document.getElementById("assessment-mark");
    const calculatedGrade = document.getElementById("calculated-grade");

    // Calculate grade whenever the mark changes
    assessmentMark.addEventListener("input", function() {

        const mark = Number(assessmentMark.value);

        if (assessmentMark.value === "") {
            calculatedGrade.textContent = "Enter a mark to see the grade.";

        } else if (mark < 0 || mark > 100) {
            calculatedGrade.textContent = "Enter a mark between 0 and 100.";

        } else if (mark >= 90) {
            calculatedGrade.textContent = "A";

        } else if (mark >= 80) {
            calculatedGrade.textContent = "B";

        } else if (mark >= 70) {
            calculatedGrade.textContent = "C";

        } else if (mark >= 60) {
            calculatedGrade.textContent = "D";

        } else if (mark >= 50) {
            calculatedGrade.textContent = "E";

        } else {
            calculatedGrade.textContent = "F";
        }

    });

    assessmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get logged-in teacher
        const currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );

        if (!currentUser || currentUser.role !== "teacher") {
            assessmentMessage.textContent = "Please log in as a teacher.";
            assessmentMessage.style.color = "var(--danger-color)";
            return;
        }

        // Collect assessment information
        const studentID = document.getElementById("assessment-student").value.trim();

        const assessmentType = document.getElementById("assessment-type").value;

        const mark = Number(assessmentMark.value);

        // Validate required fields
        if (!studentID || assessmentMark.value === "") {
            assessmentMessage.textContent = "Please complete all assessment fields.";
            assessmentMessage.style.color = "var(--danger-color)";
            return;
        }

        // Check mark range
        if (mark < 0 || mark > 100) {
            assessmentMessage.textContent = "Mark must be between 0 and 100.";
            assessmentMessage.style.color = "var(--danger-color)";
            return;
        }

        // Find registered student
        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        const studentRecord = registeredUsers.find(function(user) {
            return user.role === "student" &&
                user.studentID.toLowerCase() === studentID.toLowerCase();
        });

        if (!studentRecord) {
            assessmentMessage.textContent = "Student ID not found. Check the ID and try again.";
            assessmentMessage.style.color = "var(--danger-color)";
            return;
        }

        // Check student's assigned class
        if (studentRecord.studentClass !== currentUser.assignedClass) {
            assessmentMessage.textContent = "This student does not belong to your assigned class.";
            assessmentMessage.style.color = "var(--danger-color)";
            return;
        }

        // Get the calculated grade
        const grade = calculatedGrade.textContent;

        // Create assessment record using registered details
        const assessmentRecord = {
            class: currentUser.assignedClass,
            studentID: studentRecord.studentID,
            studentName: studentRecord.fullName,
            subject: currentUser.subject,
            type: assessmentType,
            mark: mark,
            grade: grade,
            teacherName: currentUser.fullName
        };

        // Get previously saved assessment results
        let assessmentRecords = JSON.parse(
            localStorage.getItem("assessmentRecords") || "[]"
        );

        // Add the new assessment
        assessmentRecords.push(assessmentRecord);

        // Save all assessment results
        localStorage.setItem(
            "assessmentRecords",
            JSON.stringify(assessmentRecords)
        );

        // CREATE NOTIFICATION FOR THE STUDENT AND PARENT
        let notifications = JSON.parse(
            localStorage.getItem("notifications") || "[]"
        );

        const notification = {
            studentID: studentRecord.studentID,
            message: "A new " + assessmentType +
                     " result for " + currentUser.subject +
                     " has been published.",
            date: new Date().toLocaleDateString()
        };

        notifications.push(notification);

        localStorage.setItem(
            "notifications",
            JSON.stringify(notifications)
        );

        assessmentMessage.textContent = "Assessment result saved successfully!";
        assessmentMessage.style.color = "var(--success-color)";

    });

}


// TEACHER FEEDBACK MANAGEMENT

const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect feedback information
        const studentID = document.getElementById("feedback-student").value.trim();
        const subject = document.getElementById("feedback-subject").value;
        const feedback = document.getElementById("feedback-message").value.trim();

        // Check whether required information is provided
        if (studentID === "" || feedback === "") {
            feedbackStatus.textContent = "Please complete all fields.";
            feedbackStatus.style.color = "var(--danger-color)";
            return;
        }

        // Organize the feedback information
        const feedbackRecord = {
            studentID: studentID,
            subject: subject,
            message: feedback
        };

       // Get previously saved feedback
let feedbackRecords = JSON.parse(
    localStorage.getItem("feedbackRecords")
) || [];

// Add the new feedback
feedbackRecords.push(feedbackRecord);

// Save all feedback
localStorage.setItem(
    "feedbackRecords",
    JSON.stringify(feedbackRecords)
);

        feedbackStatus.textContent = "Feedback submitted successfully!";
        feedbackStatus.style.color = "var(--success-color)";

    });

}

// SCHOOL ANNOUNCEMENT MANAGEMENT

const announcementForm = document.getElementById("announcement-form");
const announcementStatus = document.getElementById("announcement-status");

if (announcementForm) {

    announcementForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect announcement information
        const title = document.getElementById("announcement-title").value.trim();

        const content = document.getElementById("announcement-content").value.trim();


        // Check required information
        if (title === "" || content === "") {

            announcementStatus.textContent = "Please enter a title and announcement content.";
            announcementStatus.style.color = "var(--danger-color)";

            return;
        }

        // Create announcement record
        const announcementRecord = {
            title: title,
            content: content,
            date: new Date().toLocaleDateString()
        };

  // Get previously saved announcements
let announcements = JSON.parse(
    localStorage.getItem("announcements")
) || [];

// Add the new announcement
announcements.push(announcementRecord);

// Save all announcements
localStorage.setItem(
    "announcements",
    JSON.stringify(announcements)
);

displayAnnouncements();

console.log("All announcements:", announcements);

        announcementStatus.textContent = "Announcement published successfully!";
        announcementStatus.style.color = "var(--success-color)";

    });

}

// DISPLAY SCHOOL ANNOUNCEMENTS

function displayAnnouncements() {

    // Get saved announcements from localStorage
    const announcements = JSON.parse(
        localStorage.getItem("announcements")
    ) || [];

    // Find the three announcement containers
    const announcementLists = [
        document.getElementById("parent-announcement-list"),
        document.getElementById("teacher-announcement-list"),
        document.getElementById("student-announcement-list")
    ];

    // Display announcements in each container
    announcementLists.forEach(function(list) {

        // Skip if this container doesn't exist on the page
        if (!list) {
            return;
        }

        // Clear the previous content
        list.textContent = "";

        // Show a message if there are no announcements
        if (announcements.length === 0) {
            list.textContent = "No announcements available yet.";
            return;
        }

        // Create a card for each announcement
        announcements.forEach(function(announcement) {

            const card = document.createElement("article");
            card.className = "announcement-card";

            const heading = document.createElement("h4");
            heading.textContent = announcement.title;

            const paragraph = document.createElement("p");
            paragraph.textContent = announcement.content;

            const date = document.createElement("small");
            date.textContent = "Published: " + announcement.date;

            

            card.appendChild(heading);
            card.appendChild(paragraph);
            card.appendChild(date);

            list.appendChild(card);
        });

    });
}

displayAnnouncements();


// DISPLAY STUDENT ACADEMIC RESULTS

function displayAcademicResults() {

    // Get the currently logged-in user
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    // Get saved assessment records
    const assessmentRecords = JSON.parse(
        localStorage.getItem("assessmentRecords")
    ) || [];

    // Find the result table bodies
    const studentResultsBody = document.getElementById("student-results-body");
    const parentResultsBody = document.getElementById("parent-results-body");

    // Stop if nobody is logged in
    if (!currentUser) {
        return;
    }

    // Get the student's ID
    const studentID = currentUser.studentID;

    // Find results belonging to this student
    const studentResults = assessmentRecords.filter(function(record) {
        return record.studentID === studentID;
    });

    // Display results in the appropriate dashboard
    const resultTables = [studentResultsBody, parentResultsBody];

    resultTables.forEach(function(tableBody) {

        if (!tableBody) {
            return;
        }

        tableBody.textContent = "";

        if (studentResults.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;
            cell.textContent = "No academic results available yet.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        studentResults.forEach(function(record) {

            const row = document.createElement("tr");

            const subjectCell = document.createElement("td");
            subjectCell.textContent = record.subject;

            const typeCell = document.createElement("td");
            typeCell.textContent = record.type;

            const markCell = document.createElement("td");
            markCell.textContent = record.mark;

            const gradeCell = document.createElement("td");
            gradeCell.textContent = record.grade;

            row.appendChild(subjectCell);
            row.appendChild(typeCell);
            row.appendChild(markCell);
            row.appendChild(gradeCell);

            tableBody.appendChild(row);

        });

    });

}

displayAcademicResults();
displayTeacherMessages();
displayTeacherMeetingRequests();

// DISPLAY PARENT ATTENDANCE
function displayParentAttendance() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const attendanceRecords = JSON.parse(localStorage.getItem("attendanceRecords")) || [];

    const attendanceBody = document.getElementById("parent-attendance-body");

    const presentCount = document.getElementById("parent-present-count");
    const absentCount = document.getElementById("parent-absent-count");
    const lateCount = document.getElementById("parent-late-count");

    if (!currentUser || currentUser.role !== "parent" || !attendanceBody) {
        return;
    }

    const studentAttendance = attendanceRecords.filter(function(record) {
        return record.studentID === currentUser.studentID;
    });

    attendanceBody.textContent = "";

    let present = 0;
    let absent = 0;
    let late = 0;

    if (studentAttendance.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No attendance records available yet.";

        row.appendChild(cell);
        attendanceBody.appendChild(row);

    } else {

        studentAttendance.forEach(function(record) {

            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            dateCell.textContent = record.date;

            const subjectCell = document.createElement("td");
            subjectCell.textContent = record.subject;

            const teacherCell = document.createElement("td");
         teacherCell.textContent = record.teacherName || "Not provided";

            const statusCell = document.createElement("td");
            statusCell.textContent = record.status;

            row.appendChild(dateCell);
            row.appendChild(subjectCell);
            row.appendChild(teacherCell);
            row.appendChild(statusCell);

            attendanceBody.appendChild(row);

            if (record.status === "Present") {
                present++;
            } else if (record.status === "Absent") {
                absent++;
            } else if (record.status === "Late") {
                late++;
            }
        });
    }

    presentCount.textContent = present;
    absentCount.textContent = absent;
    lateCount.textContent = late;
}

displayParentAttendance();

// DISPLAY STUDENT ATTENDANCE
function displayStudentAttendance() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const attendanceRecords = JSON.parse(localStorage.getItem("attendanceRecords")) || [];

    const attendanceBody = document.getElementById("student-attendance-body");

    if (!currentUser || currentUser.role !== "student" || !attendanceBody) {
        return;
    }

    const studentAttendance = attendanceRecords.filter(function(record) {
        return record.studentID === currentUser.studentID;
    });

    attendanceBody.textContent = "";

    if (studentAttendance.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "No attendance records available yet.";

        row.appendChild(cell);
        attendanceBody.appendChild(row);

        return;
    }

    studentAttendance.forEach(function(record) {

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = record.date;

        const subjectCell = document.createElement("td");
        subjectCell.textContent = record.subject;

        const statusCell = document.createElement("td");
        statusCell.textContent = record.status;

        row.appendChild(dateCell);
        row.appendChild(subjectCell);
        row.appendChild(statusCell);

        attendanceBody.appendChild(row);
    });
}

displayStudentAttendance();



// DISPLAY TEACHER FEEDBACK

function displayFeedback() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const feedbackRecords = JSON.parse(
        localStorage.getItem("feedbackRecords")
    ) || [];

    const feedbackLists = [
        document.getElementById("parent-feedback-list"),
        document.getElementById("student-feedback-list")
    ];

   if (!currentUser || !currentUser.studentID) {
    return;
}

    const studentFeedback = feedbackRecords.filter(function(record) {
        return record.studentID === currentUser.studentID;
    });

    feedbackLists.forEach(function(list) {

        if (!list) return;

        list.textContent = "";

        if (studentFeedback.length === 0) {
            list.textContent = "No teacher feedback available yet.";
            return;
        }

        studentFeedback.forEach(function(record) {

            const card = document.createElement("article");
            card.className = "feedback-card";

            const heading = document.createElement("h4");
            heading.textContent = record.subject + " Teacher";

            const student = document.createElement("p");
            student.textContent = "Student ID: " + record.studentID;

            const message = document.createElement("p");
            message.textContent = record.message;

            card.appendChild(heading);
            card.appendChild(student);
            card.appendChild(message);

            list.appendChild(card);
        });

    });
}

displayFeedback();

// DISPLAY LOGGED-IN TEACHER PROFILE

function displayTeacherProfile() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    if (
    !currentUser ||
    currentUser.role !== "teacher" ||
    !document.getElementById("teacher-name") ||
    !document.getElementById("teacher-id-display") ||
    !document.getElementById("teacher-subject") ||
    !document.getElementById("teacher-class-display")
) {
    return;
}

    document.getElementById("teacher-name").textContent =
        "Name: " + currentUser.fullName;

    document.getElementById("teacher-id-display").textContent =
        "Teacher ID: " + currentUser.teacherID;

    document.getElementById("teacher-subject").textContent =
        "Subject: " + currentUser.subject;

    document.getElementById("teacher-class-display").textContent =
        "Assigned Class: " + currentUser.assignedClass;
}


// =========================================
// DISPLAY TEACHER'S ASSIGNED CLASS AND SUBJECT
// =========================================

function displayTeacherWorkDetails() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "teacher") return;

    // Attendance details
    const attendanceClass = document.getElementById("attendance-class");
    const attendanceSubject = document.getElementById("attendance-subject");

    const attendanceClassDisplay = document.getElementById("attendance-class-display");
    const attendanceSubjectDisplay = document.getElementById("attendance-subject-display");

    if (attendanceClass && attendanceSubject) {

        attendanceClass.value = currentUser.assignedClass;
        attendanceSubject.value = currentUser.subject;

        attendanceClassDisplay.textContent = currentUser.assignedClass;
        attendanceSubjectDisplay.textContent = currentUser.subject;
    }

    // Assessment details
    const assessmentClass = document.getElementById("assessment-class");
    const assessmentSubject = document.getElementById("assessment-subject");

    const assessmentClassDisplay = document.getElementById("assessment-class-display");
    const assessmentSubjectDisplay = document.getElementById("assessment-subject-display");

    if (assessmentClass && assessmentSubject) {

        assessmentClass.value = currentUser.assignedClass;
        assessmentSubject.value = currentUser.subject;

        assessmentClassDisplay.textContent = currentUser.assignedClass;
        assessmentSubjectDisplay.textContent = currentUser.subject;
    }
}


displayTeacherProfile();
displayTeacherWorkDetails();


// DISPLAY LOGGED-IN USER PROFILE
function displayUserProfile() {

    // Check whether the profile section exists on this page
    const profileName = document.getElementById("profile-name");
    const profileEmail = document.getElementById("profile-email");
    const profilePhone = document.getElementById("profile-phone");
    const profileRole = document.getElementById("profile-role");
    const roleDetails = document.getElementById("role-specific-profile");

    // Stop if this page does not contain the profile section
    if (!profileName || !profileEmail || !profilePhone ||
        !profileRole || !roleDetails) {
        return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) return;

    profileName.textContent = "Full Name: " + currentUser.fullName;
    profileEmail.textContent = "Email: " + currentUser.email;
    profilePhone.textContent = "Phone: " + currentUser.phone;
    profileRole.textContent = "Account Type: " + currentUser.role;

    roleDetails.textContent = "";

    function addProfileDetail(label, value) {
        const paragraph = document.createElement("p");
        paragraph.textContent = label + ": " + (value || "Not provided");
        roleDetails.appendChild(paragraph);
    }

    if (currentUser.role === "teacher") {

        addProfileDetail("Teacher ID", currentUser.teacherID);
        addProfileDetail("Subject", currentUser.subject);
        addProfileDetail("Assigned Class", currentUser.assignedClass);

    } else if (currentUser.role === "student") {

        addProfileDetail("Student ID", currentUser.studentID);
        addProfileDetail("Grade", currentUser.grade);
        addProfileDetail("Class", currentUser.studentClass);

    } else if (currentUser.role === "parent") {

        addProfileDetail("Child's Name", currentUser.childName);
        addProfileDetail("Student ID", currentUser.studentID);
        addProfileDetail("Relationship", currentUser.relationship);
    }
}

displayUserProfile();



// DISPLAY USER NOTIFICATIONS
function displayNotifications() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const notifications = JSON.parse(
        localStorage.getItem("notifications") || "[]"
    );

    if (!currentUser) return;

    let notificationList;

    // Find the correct notification list
    if (currentUser.role === "parent") {
        notificationList = document.getElementById("parent-notification-list");
    } 
    else if (currentUser.role === "student") {
        notificationList = document.getElementById("student-notification-list");
    } 
    else if (currentUser.role === "teacher") {
        notificationList = document.getElementById("teacher-notification-list");
    } 
    else if (currentUser.role === "admin") {
        notificationList = document.getElementById("admin-notification-list");
    }

    if (!notificationList) return;

    notificationList.innerHTML = "";

    let userNotifications = [];

    // Student and parent notifications
    if (currentUser.role === "student" || currentUser.role === "parent") {

        userNotifications = notifications.filter(function(notification) {
            return notification.studentID === currentUser.studentID;
        });

    }

    // Teacher notifications
    else if (currentUser.role === "teacher") {

        userNotifications = notifications.filter(function(notification) {
            return notification.teacherID === currentUser.teacherID;
        });

    }

    // Admin notifications
    else if (currentUser.role === "admin") {

        userNotifications = notifications.filter(function(notification) {
            return notification.role === "admin";
        });

    }

    if (userNotifications.length === 0) {

        const item = document.createElement("li");
        item.textContent = "You have no new notifications.";
        notificationList.appendChild(item);

        return;
    }

    userNotifications.forEach(function(notification) {

        const item = document.createElement("li");

        item.textContent =
            notification.message + " (" + notification.date + ")";

        notificationList.appendChild(item);

    });
}

displayNotifications();

// NOTIFICATIONS NAVIGATION
const notificationsLink = document.getElementById("notifications-link");

if (notificationsLink) {
    notificationsLink.addEventListener("click", function(event) {
        event.preventDefault();

        const currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );

        if (!currentUser) return;

        let sectionID = "";

        if (currentUser.role === "parent") {
            sectionID = "parent-notification-list";
        }
        else if (currentUser.role === "student") {
            sectionID = "student-notification-list";
        }
        else if (currentUser.role === "teacher") {
            sectionID = "teacher-notification-list";
        }
        else if (currentUser.role === "admin") {
            sectionID = "admin-notification-list";
        }

        const notificationSection = document.getElementById(sectionID);

        if (notificationSection) {
            notificationSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// DISPLAY TEACHER'S ASSIGNED CLASS AND STUDENT DIRECTORY

function displayTeacherClasses() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers")
    ) || [];

    const assignedClassesList = document.getElementById("assigned-classes-list");
    const studentDirectoryBody = document.getElementById("student-directory-body");

    if (!currentUser || currentUser.role !== "teacher") {
        return;
    }

    if (!assignedClassesList || !studentDirectoryBody) {
        return;
    }

    // DISPLAY ASSIGNED CLASS

    assignedClassesList.textContent = "";

    const classItem = document.createElement("li");
    classItem.textContent = currentUser.assignedClass;

    assignedClassesList.appendChild(classItem);

    // SET TEACHER'S ASSESSMENT CLASS

const assessmentClass = document.getElementById("assessment-class");

if (assessmentClass) {
    assessmentClass.innerHTML = "";

    const option = document.createElement("option");
    option.value = currentUser.assignedClass;
    option.textContent = currentUser.assignedClass;

    assessmentClass.appendChild(option);
}


    // DISPLAY STUDENTS IN THE TEACHER'S CLASS

    const students = registeredUsers.filter(function(user) {

        return user.role === "student" &&
               user.studentClass === currentUser.assignedClass;

    });

    studentDirectoryBody.textContent = "";

    if (students.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "No students registered in this class yet.";

        row.appendChild(cell);
        studentDirectoryBody.appendChild(row);

        return;
    }

    students.forEach(function(student) {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.studentID;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.fullName;

        const classCell = document.createElement("td");
        classCell.textContent = student.studentClass;

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(classCell);

        studentDirectoryBody.appendChild(row);

    });
}

displayTeacherClasses();

// DISPLAY PARENT'S CHILD PROFILE

function displayChildProfile() {

    // Get the currently logged-in parent
    const currentUser = JSON.parse(
        localStorage.getItem("currentUser")
    );

    // Make sure the logged-in user is a parent
    if (!currentUser || currentUser.role !== "parent") {
        return;
    }

    // Get all registered users
    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers")
    ) || [];

    // Find the child using the Student ID from parent registration
    const child = registeredUsers.find(function(user) {
        return user.role === "student" &&
               user.studentID === currentUser.studentID;
    });

    // Get the HTML elements
    const childSelect = document.getElementById("child-select");
    const studentIDDisplay = document.getElementById("child-student-id");
    const gradeDisplay = document.getElementById("child-grade");
    const classDisplay = document.getElementById("child-class");

    if (!childSelect || !studentIDDisplay || !gradeDisplay || !classDisplay) {
        return;
    }

    // Display the child's name in the dropdown
    childSelect.innerHTML = "";

    const option = document.createElement("option");

    option.value = currentUser.studentID;
    option.textContent = currentUser.childName;

    childSelect.appendChild(option);

    // Display the child's information
    studentIDDisplay.textContent =
        "Student ID: " + currentUser.studentID;

    if (child) {
        gradeDisplay.textContent = "Grade: " + child.grade;
        classDisplay.textContent = "Class: " + child.studentClass;
    } else {
        gradeDisplay.textContent = "Grade: Not registered yet";
        classDisplay.textContent = "Class: Not registered yet";
    }

}

displayChildProfile();


/* =========================================
   COMMUNICATION PAGE FUNCTIONALITY
========================================= */

// =========================================
// 1. DISPLAY MESSAGES
// =========================================


function displayMessages() {

    const history = document.getElementById("message-history");

    if (!history) return;

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const allMessages = JSON.parse(
        localStorage.getItem("schoolMessages") || "[]"
    );

    const messages = currentUser
        ? allMessages.filter(message =>
            message.senderEmail === currentUser.email
          )
        : [];

    history.innerHTML = "";

    if (messages.length === 0) {
        history.textContent = "No messages yet.";
        return;
    }

    messages.forEach(function(message) {

        const card = document.createElement("article");
        card.className = "message-card";

        const heading = document.createElement("h3");
        heading.textContent = message.subject;

        const sender = document.createElement("p");
        sender.textContent = "From: " + message.sender;

        const recipient = document.createElement("p");
        recipient.textContent = "To: " + message.recipient;

        const student = document.createElement("p");
        student.textContent = "Student: " + message.studentName;

        const content = document.createElement("p");
        content.textContent = "Message: " + message.content;

        const date = document.createElement("p");
        date.textContent = "Date: " + message.date;

        const reply = document.createElement("p");
        reply.textContent = message.reply
            ? "Teacher's Reply: " + message.reply
            : "No teacher reply yet.";

        const replyDate = document.createElement("p");

        if (message.replyDate) {
            replyDate.textContent = "Reply Date: " + message.replyDate;
        }

        card.append(
            heading,
            sender,
            recipient,
            student,
            content,
            date,
            reply,
            replyDate
        );

        history.appendChild(card);
    });
}

// =========================================
// DISPLAY TEACHER MESSAGE INBOX
// =========================================

function displayTeacherMessages() {

    const inbox = document.getElementById("teacher-message-inbox");

    if (!inbox) return;

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "teacher") return;

    const messages = JSON.parse(
        localStorage.getItem("schoolMessages") || "[]"
    );

    const teacherMessages = messages.filter(function(message) {
        return message.recipient === currentUser.teacherID;
    });

    inbox.innerHTML = "";

    if (teacherMessages.length === 0) {
        inbox.textContent = "No messages received yet.";
        return;
    }

    teacherMessages.forEach(function(message) {

        const card = document.createElement("article");
        card.className = "message-card";

        card.innerHTML = `
    <h4>${message.subject}</h4>
    <p>From: ${message.sender}</p>
    <p>Student: ${message.studentName}</p>
    <p>Message: ${message.content}</p>
    <p>Date: ${message.date}</p>

    <label>Reply:</label>
    <textarea class="teacher-reply"
        placeholder="Write your reply...">${message.reply || ""}</textarea>

    <button type="button" class="send-reply"
        data-index="${messages.indexOf(message)}">
        Send Reply
    </button>

    <p class="reply-status"></p>
`;

        inbox.appendChild(card);

        const replyButton = card.querySelector(".send-reply");

replyButton.addEventListener("click", function() {

    const replyText = card.querySelector(".teacher-reply").value.trim();

    if (!replyText) {
        alert("Please write a reply first.");
        return;
    }

    const messageIndex = Number(this.dataset.index);

    messages[messageIndex].reply = replyText;
    messages[messageIndex].replyDate = new Date().toLocaleString();

    localStorage.setItem(
        "schoolMessages",
        JSON.stringify(messages)
    );

    alert("Reply sent successfully!");

    displayTeacherMessages();
});
    });
}

// =========================================
// DISPLAY TEACHER MEETING REQUESTS
// =========================================

function displayTeacherMeetingRequests() {

    const container = document.getElementById("teacher-meeting-requests");

    if (!container) return;

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser || currentUser.role !== "teacher") return;

    const meetings = JSON.parse(
        localStorage.getItem("schoolMeetings") || "[]"
    );

    const teacherMeetings = meetings.filter(function(meeting) {
        return meeting.teacherID === currentUser.teacherID;
    });

    container.innerHTML = "";

    if (teacherMeetings.length === 0) {
        container.textContent = "No meeting requests yet.";
        return;
    }

    teacherMeetings.forEach(function(meeting) {

        const card = document.createElement("article");
        card.className = "meeting-card";

        const details = document.createElement("p");
        details.textContent =
            "Student: " + meeting.student +
            " | Date: " + meeting.date +
            " | Time: " + meeting.time +
            " | Reason: " + meeting.reason;

        const status = document.createElement("p");
        status.textContent = "Status: " + meeting.status;

        card.append(details, status);

        if (meeting.status === "Pending") {

            const approve = document.createElement("button");
            approve.textContent = "Approve";

            approve.addEventListener("click", function() {
                meeting.status = "Approved";
                meeting.response = "Your meeting request has been approved.";

                localStorage.setItem(
                    "schoolMeetings",
                    JSON.stringify(meetings)
                );

                displayTeacherMeetingRequests();
            });

            const reject = document.createElement("button");
            reject.textContent = "Reject";

            reject.addEventListener("click", function() {
                meeting.status = "Rejected";
                meeting.response = "Your meeting request has been rejected.";

                localStorage.setItem(
                    "schoolMeetings",
                    JSON.stringify(meetings)
                );

                displayTeacherMeetingRequests();
            });

            card.append(approve, reject);
        }

        container.appendChild(card);
    });
}

// =========================================
// 2. SEND MESSAGE
// =========================================

const messageForm = document.getElementById("message-form");

if (messageForm) {

    messageForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const senderRole =
            document.getElementById("sender-role").value;

        const studentName =
            document.getElementById("student-name").value.trim();

        const recipient =
            document.getElementById("recipient").value;

        const subject =
            document.getElementById("message-subject").value.trim();

        const content =
            document.getElementById("message-content").value.trim();

        if (!senderRole || !studentName || !recipient ||
            !subject || !content) {

            alert("Please complete all message fields.");
            return;
        }

        const currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );

        const messages = JSON.parse(
            localStorage.getItem("schoolMessages") || "[]"
        );

        messages.push({

            sender: senderRole,
            senderEmail: currentUser ? currentUser.email : "",
            senderID: currentUser
                ? (currentUser.studentID || currentUser.teacherID || "")
                : "",
            studentName: studentName,
            recipient: recipient,
            subject: subject,
            content: content,
            date: new Date().toLocaleString(),
            reply: ""

        });

        localStorage.setItem(
            "schoolMessages",
            JSON.stringify(messages)
        );

        messageForm.reset();

        displayMessages();

        displayCommunicationNotifications();

        alert("Message saved successfully!");

    });
}

// =========================================
// 3. DISPLAY MEETING REQUESTS
// =========================================

function displayMeetingRequests() {

    const tableBody =
        document.getElementById("meeting-status-body");

    if (!tableBody) return;

    const meetings =
        JSON.parse(localStorage.getItem("schoolMeetings")) || [];

    tableBody.innerHTML = "";

    if (meetings.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No meeting requests yet.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    meetings.forEach(function(meeting) {

        const row = document.createElement("tr");

        const values = [
            meeting.teacher,
            meeting.date + " " + meeting.time,
            meeting.reason,
            meeting.status,
            meeting.response
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        tableBody.appendChild(row);
    });
}



// =========================================
// 4. SUBMIT MEETING REQUEST
// =========================================

const meetingForm = document.getElementById("meeting-form");

if (meetingForm) {

    meetingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const student =
            document.getElementById("meeting-student").value.trim();

        const teacher =
            document.getElementById("meeting-teacher").value;

        const reason =
            document.getElementById("meeting-reason").value;

        const date =
            document.getElementById("meeting-date").value;

        const time =
            document.getElementById("meeting-time").value;

        const details =
            document.getElementById("meeting-details").value.trim();

        if (!student || !teacher || !reason || !date || !time) {
            alert("Please complete all required fields.");
            return;
        }

        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        const selectedTeacher = registeredUsers.find(function(user) {
            return user.role === "teacher" &&
                user.teacherID === teacher;
        });

        const meetings = JSON.parse(
            localStorage.getItem("schoolMeetings") || "[]"
        );

        meetings.push({

            student: student,
            teacher: selectedTeacher ? selectedTeacher.fullName : teacher,
            teacherID: teacher,
            reason: reason,
            date: date,
            time: time,
            details: details,
            status: "Pending",
            response: "Waiting for teacher response"

        });

        localStorage.setItem(
            "schoolMeetings",
            JSON.stringify(meetings)
        );

        // SEND NOTIFICATION TO TEACHER
        if (selectedTeacher) {

            const notifications = JSON.parse(
                localStorage.getItem("notifications") || "[]"
            );

            notifications.push({
                role: "teacher",
                teacherID: selectedTeacher.teacherID,
                message: "New meeting request from " + student,
                date: new Date().toLocaleString()
            });

            localStorage.setItem(
                "notifications",
                JSON.stringify(notifications)
            );
        }

        meetingForm.reset();

        displayMeetingRequests();

        displayCommunicationNotifications();

        alert("Meeting request submitted successfully!");

    });
}



// =========================================
// 5. DISPLAY COMMUNICATION NOTIFICATIONS
// =========================================

function displayCommunicationNotifications() {

    const container =
        document.getElementById("communication-notifications-list");

    if (!container) return;

    const messages =
        JSON.parse(localStorage.getItem("schoolMessages")) || [];

    const meetings =
        JSON.parse(localStorage.getItem("schoolMeetings")) || [];

    container.innerHTML = "";

    if (messages.length === 0 && meetings.length === 0) {

        container.textContent = "No notifications yet.";
        return;
    }

    messages.forEach(function(message) {

        const notification = document.createElement("p");

        notification.textContent =
            "New message submitted: " + message.subject;

        container.appendChild(notification);
    });

    meetings.forEach(function(meeting) {

        const notification = document.createElement("p");

        notification.textContent =
            "Meeting request with " + meeting.teacher +
            " - Status: " + meeting.status;

        container.appendChild(notification);
    });
}


// =========================================
// 6. INITIALIZE COMMUNICATION PAGE
// =========================================

displayMessages();
displayMeetingRequests();
displayCommunicationNotifications();

// REPORT AN ISSUE
const issueReportForm = document.getElementById("issue-report-form");

if (issueReportForm) {
    issueReportForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const issueType = document.getElementById("issue-type").value;
        const issueDescription = document.getElementById("issue-description").value.trim();
        const message = document.getElementById("issue-report-message");

        if (!issueType || !issueDescription) {
            message.textContent = "Please complete all fields.";
            return;
        }

        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

        const reports = JSON.parse(localStorage.getItem("issueReports") || "[]");

        const newReport = {
            issueType: issueType,
            description: issueDescription,
            reportedBy: currentUser ? currentUser.fullName : "Unknown User",
            date: new Date().toLocaleString(),
            status: "Pending"
        };

        reports.push(newReport);

        localStorage.setItem("issueReports", JSON.stringify(reports));

        message.textContent = "Your issue report has been submitted successfully!";

        issueReportForm.reset();
    });
}

// DISPLAY ADMIN STUDENT AND TEACHER RECORDS
function displayAdminRecords() {

    const studentTable = document.getElementById("admin-student-records");
    const teacherTable = document.getElementById("admin-teacher-records");

    if (!studentTable || !teacherTable) return;

    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
    );

    // Display registered students
    studentTable.innerHTML = "";

    const students = registeredUsers.filter(user => user.role === "student");

    if (students.length === 0) {
        studentTable.innerHTML =
            '<tr><td colspan="5">No students registered yet.</td></tr>';
    } else {
        students.forEach(user => {
            const row = document.createElement("tr");

            [
                user.fullName,
                user.email,
                user.studentID,
                user.grade,
                user.studentClass
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value || "Not provided";
                row.appendChild(cell);
            });

            studentTable.appendChild(row);
        });
    }

    // Display registered teachers
    teacherTable.innerHTML = "";

    const teachers = registeredUsers.filter(user => user.role === "teacher");

    if (teachers.length === 0) {
        teacherTable.innerHTML =
            '<tr><td colspan="5">No teachers registered yet.</td></tr>';
    } else {
        teachers.forEach(user => {
            const row = document.createElement("tr");

            [
                user.fullName,
                user.email,
                user.teacherID,
                user.subject,
                user.assignedClass
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value || "Not provided";
                row.appendChild(cell);
            });

            teacherTable.appendChild(row);
        });
    }
}

// DISPLAY AND MANAGE TEACHER VERIFICATION
function displayAdminTeacherVerification() {

    const teacherTable = document.getElementById("admin-teacher-verification");

    if (!teacherTable) return;

    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
    );

    const teachers = registeredUsers.filter(
        user => user.role === "teacher"
    );

    teacherTable.innerHTML = "";

    if (teachers.length === 0) {
        teacherTable.innerHTML =
            '<tr><td colspan="5">No teachers registered yet.</td></tr>';
        return;
    }

    teachers.forEach((teacher, index) => {

        const row = document.createElement("tr");

        const details = [
            teacher.fullName,
            teacher.teacherID,
            teacher.subject
        ];

        details.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "Not provided";
            row.appendChild(cell);
        });

        // Verification status
        const statusCell = document.createElement("td");

        statusCell.textContent = teacher.verificationStatus || "Pending";

        row.appendChild(statusCell);

        // Approval action
        const actionCell = document.createElement("td");

        if (teacher.verificationStatus === "Approved") {

            actionCell.textContent = "Approved";

        } else {

            const approveButton = document.createElement("button");

            approveButton.type = "button";
            approveButton.textContent = "Approve";
            approveButton.className = "btn btn-primary";
            approveButton.dataset.teacherIndex = index;

            actionCell.appendChild(approveButton);
        }

        row.appendChild(actionCell);

        teacherTable.appendChild(row);
    });
}


// HANDLE TEACHER APPROVAL
const teacherVerificationTable = document.getElementById(
    "admin-teacher-verification"
);

if (teacherVerificationTable) {

    teacherVerificationTable.addEventListener("click", function(event) {

        if (!event.target.matches("button[data-teacher-index]")) return;

        const teacherIndex = Number(event.target.dataset.teacherIndex);

        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        const teachers = registeredUsers
            .map((user, index) => ({ user, index }))
            .filter(item => item.user.role === "teacher");

        const selectedTeacher = teachers[teacherIndex];

        if (!selectedTeacher) return;

        registeredUsers[selectedTeacher.index].verificationStatus = "Approved";

        localStorage.setItem(
            "registeredUsers",
            JSON.stringify(registeredUsers)
        );

        displayAdminTeacherVerification();
        displayAdminRecords();
    });
}
// DISPLAY AND MANAGE PARENT VERIFICATION
function displayAdminParentVerification() {

    const parentTable = document.getElementById("admin-parent-verification");

    if (!parentTable) return;

    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
    );

    const parents = registeredUsers.filter(
        user => user.role === "parent"
    );

    parentTable.innerHTML = "";

    if (parents.length === 0) {
        parentTable.innerHTML =
            '<tr><td colspan="6">No parents registered yet.</td></tr>';
        return;
    }

    parents.forEach((parent, index) => {

        const row = document.createElement("tr");

        const details = [
            parent.fullName,
            parent.childName,
            parent.studentID,
            parent.relationship
        ];

        details.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "Not provided";
            row.appendChild(cell);
        });

        // Verification status
        const statusCell = document.createElement("td");

        statusCell.textContent = parent.verificationStatus || "Pending";

        row.appendChild(statusCell);

        // Approval action
        const actionCell = document.createElement("td");

        if (parent.verificationStatus === "Approved") {

            actionCell.textContent = "Approved";

        } else {

            const approveButton = document.createElement("button");

            approveButton.type = "button";
            approveButton.textContent = "Approve";
            approveButton.className = "btn btn-primary";
            approveButton.dataset.parentIndex = index;

            actionCell.appendChild(approveButton);
        }

        row.appendChild(actionCell);

        parentTable.appendChild(row);
    });
}


// HANDLE PARENT APPROVAL
const parentVerificationTable = document.getElementById(
    "admin-parent-verification"
);

if (parentVerificationTable) {

    parentVerificationTable.addEventListener("click", function(event) {

        if (!event.target.matches("button[data-parent-index]")) return;

        const parentIndex = Number(event.target.dataset.parentIndex);

        const registeredUsers = JSON.parse(
            localStorage.getItem("registeredUsers") || "[]"
        );

        const parents = registeredUsers
            .map((user, index) => ({ user, index }))
            .filter(item => item.user.role === "parent");

        const selectedParent = parents[parentIndex];

        if (!selectedParent) return;

        registeredUsers[selectedParent.index].verificationStatus = "Approved";

        localStorage.setItem(
            "registeredUsers",
            JSON.stringify(registeredUsers)
        );

        displayAdminParentVerification();
    });
}


// DISPLAY PARENT ISSUES IN ADMIN DASHBOARD
function displayAdminParentIssues() {

    const issuesTable = document.getElementById("admin-parent-issues");

    if (!issuesTable) return;

    const reports = JSON.parse(
        localStorage.getItem("issueReports") || "[]"
    );

    issuesTable.innerHTML = "";

    if (reports.length === 0) {
        issuesTable.innerHTML =
            '<tr><td colspan="5">No parent reports submitted yet.</td></tr>';
        return;
    }

    reports.forEach(report => {

        const row = document.createElement("tr");

        const issueNames = {
            attendance: "Incorrect Attendance",
            academic: "Incorrect Academic Result",
            other: "Other"
        };

        const details = [
            report.reportedBy,
            issueNames[report.issueType] || report.issueType,
            report.description,
            report.date,
            report.status
        ];

        details.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value || "Not provided";

            row.appendChild(cell);

        });

        issuesTable.appendChild(row);

    });
}
// LOAD REGISTERED TEACHERS INTO MESSAGE AND MEETING DROPDOWNS
function loadMeetingTeachers() {

    const registeredUsers = JSON.parse(
        localStorage.getItem("registeredUsers") || "[]"
    );

    const teachers = registeredUsers.filter(
        user => user.role === "teacher"
    );

    const teacherDropdowns = [
        document.getElementById("meeting-teacher"),
        document.getElementById("recipient")
    ];

    teacherDropdowns.forEach(function(dropdown) {

        if (!dropdown) return;

        dropdown.innerHTML = '<option value="">Choose a teacher</option>';

        teachers.forEach(function(teacher) {

            const option = document.createElement("option");

            option.value = teacher.teacherID;

            option.textContent =
                teacher.fullName + " - " + teacher.subject;

            dropdown.appendChild(option);
        });
    });
}

loadMeetingTeachers();