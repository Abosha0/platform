function getStudentProfileFromStorage(storage = window.localStorage) {
    const userCode = storage.getItem('userCode') || '';
    const userName = storage.getItem('userName') || 'طالب جديد';
    const userGrade = storage.getItem('userGrade') || 'الثاني الثانوي';

    let studentsList = [];
    let attendanceRecords = [];
    let quizResults = [];

    try {
        studentsList = JSON.parse(storage.getItem('studentsList') || '[]');
        attendanceRecords = JSON.parse(storage.getItem('attendanceRecords') || '[]');
        quizResults = JSON.parse(storage.getItem('quizResults') || '[]');
    } catch (error) {
        console.warn('تعذر قراءة بيانات الطلاب:', error);
    }

    const student = studentsList.find(item => String(item.code || '').toUpperCase() === String(userCode || '').toUpperCase()) || null;
    const attendedRecords = attendanceRecords.filter(record => String(record.studentCode || '').toUpperCase() === String(userCode || '').toUpperCase());
    const completedExams = quizResults.filter(result => String(result.studentCode || '').toUpperCase() === String(userCode || '').toUpperCase());
    const latestResult = completedExams.length > 0 ? completedExams[completedExams.length - 1] : null;
    const attendanceRate = typeof student?.attendanceRate === 'number'
        ? student.attendanceRate
        : (attendedRecords.length > 0 ? 100 : 0);

    return {
        name: student?.name || userName,
        code: student?.code || userCode,
        grade: student?.grade || userGrade,
        role: storage.getItem('userRole') === 'admin' ? 'إدارة' : 'طالب',
        attendanceRate,
        attendanceCount: attendedRecords.length,
        completedExams: completedExams.length,
        latestScoreText: latestResult ? `${latestResult.earnedScore}/${latestResult.totalScore}` : '—',
        latestPercentage: latestResult ? `${latestResult.percentage || 0}%` : '—'
    };
}

if (typeof module !== 'undefined') {
    module.exports = { getStudentProfileFromStorage };
}
