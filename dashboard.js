document.addEventListener("DOMContentLoaded", () => {
    const userRole = localStorage.getItem("userRole");

    if (!userRole) {
        window.location.replace("index.html");
        return;
    }

    const profile = typeof getStudentProfileFromStorage === "function"
        ? getStudentProfileFromStorage(localStorage)
        : {
            name: localStorage.getItem("userName") || "طالب جديد",
            code: localStorage.getItem("userCode") || "—",
            grade: localStorage.getItem("userGrade") || "الثاني الثانوي",
            role: userRole === "admin" ? "إدارة" : "طالب",
            attendanceRate: 0,
            completedExams: 0,
            latestScoreText: "—"
        };

    const studentNameEl = document.getElementById("dashStudentName");
    const studentCodeEl = document.getElementById("dashStudentCode");
    const studentGradeEl = document.getElementById("dashStudentGrade");
    const roleBadgeEl = document.getElementById("dashRoleBadge");
    const attendanceRateEl = document.getElementById("attendanceRateValue");
    const latestScoreEl = document.getElementById("latestScoreValue");
    const completedExamsEl = document.getElementById("completedExamsValue");

    if (studentNameEl) studentNameEl.textContent = profile.name;
    if (studentCodeEl) studentCodeEl.textContent = profile.code;
    if (studentGradeEl) studentGradeEl.textContent = profile.grade;
    if (roleBadgeEl) roleBadgeEl.textContent = profile.role;
    if (attendanceRateEl) attendanceRateEl.textContent = `${profile.attendanceRate}%`;
    if (latestScoreEl) latestScoreEl.textContent = profile.latestScoreText;
    if (completedExamsEl) completedExamsEl.textContent = `${profile.completedExams} امتحان`;

    const adminBar = document.getElementById("adminQuickBar");
    if (adminBar) {
        adminBar.style.display = userRole === "admin" ? "flex" : "none";
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.clear();
            window.location.replace("index.html");
        });
    }
});
