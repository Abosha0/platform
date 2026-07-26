// دالة للتنقل بين الخانات بـ Enter
// فحص الجلسة فور تحميل صفحة تسجيل الدخول
document.addEventListener("DOMContentLoaded", () => {
    const userRole = localStorage.getItem("userRole");
    
    // لو المسجل موجود بالفعل في الـ LocalStorage، وجهه فوراً للـ Dashboard
    if (userRole) {
        window.location.replace("student-dashboard.html");
        return;
    }
});
function handleEnterKey(event, nextElementId) {
    if (event.key === "Enter") {
        event.preventDefault(); // منع الإرسال التلقائي للفورم
        
        const nextElement = document.getElementById(nextElementId);
        if (nextElement) {
            if (nextElementId === 'submitBtn') {
                // إذا كان العنصر التالي هو الزرار، يتم تنفيذ تسجيل الدخول مباشرة
                handleLogin();
            } else {
                // إذا كان العنصر التالي Input، يتم التركيز عليه (Focus)
                nextElement.focus();
            }
        }
    }
}

// دالة تسجيل الدخول
function handleLogin() {
    const userCodeInput = document.getElementById("userCode");
    const userPasswordInput = document.getElementById("userPassword");
    const errorMsg = document.getElementById("errorMessage");

    const userCode = userCodeInput ? userCodeInput.value.trim() : "";
    const password = userPasswordInput ? userPasswordInput.value.trim() : "";

    // التأكد من إدخال الكود
    if (!userCode) {
        if (errorMsg) {
            errorMsg.style.display = "block";
            errorMsg.textContent = "يرجى كتابة كود الدخول الخاص بك أولاً!";
        }
        return;
    }

    if (errorMsg) errorMsg.style.display = "none";

    if (userCode.toLowerCase() === "admin" && password === "1234") {
        localStorage.setItem("userRole", "admin");
        localStorage.setItem("userName", "أ/ عبد القادر مجدي");
        localStorage.setItem("userCode", "ADM-001");
        localStorage.setItem("userGrade", "إدارة / معلم");
        window.location.href = "student-dashboard.html";
    } 
    else {
        const studentsList = JSON.parse(localStorage.getItem("studentsList") || "[]");
        const matchedStudent = studentsList.find(student => String(student.code || "").toUpperCase() === userCode.toUpperCase());

        localStorage.setItem("userRole", "student");
        localStorage.setItem("userCode", userCode);
        localStorage.setItem("userName", matchedStudent ? matchedStudent.name : "طالب / " + userCode);
        localStorage.setItem("userGrade", matchedStudent ? matchedStudent.grade : "الثاني الثانوي");
        window.location.href = "student-dashboard.html";
    }
}