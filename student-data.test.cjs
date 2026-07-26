const test = require('node:test');
const assert = require('node:assert/strict');
const { getStudentProfileFromStorage } = require('./student-data.js');

test('يستخدم بيانات الطالب الحقيقي عند وجود كود مطابق في studentsList', () => {
  const storage = {
    data: {},
    getItem(key) { return this.data[key] ?? null; },
    setItem(key, value) { this.data[key] = String(value); }
  };

  storage.setItem('userRole', 'student');
  storage.setItem('userCode', 'STD-101');
  storage.setItem('userName', 'طالب عام');
  storage.setItem('userGrade', 'الثاني الثانوي');
  storage.setItem('studentsList', JSON.stringify([
    { code: 'STD-101', name: 'أحمد محمد', grade: 'الثالث الثانوي', attendanceRate: 92 }
  ]));
  storage.setItem('attendanceRecords', JSON.stringify([
    { studentCode: 'STD-101', date: '01/01/2026' },
    { studentCode: 'STD-101', date: '02/01/2026' }
  ]));
  storage.setItem('quizResults', JSON.stringify([
    { studentCode: 'STD-101', earnedScore: 18, totalScore: 20 },
    { studentCode: 'STD-101', earnedScore: 15, totalScore: 20 }
  ]));

  const profile = getStudentProfileFromStorage(storage);

  assert.equal(profile.name, 'أحمد محمد');
  assert.equal(profile.code, 'STD-101');
  assert.equal(profile.grade, 'الثالث الثانوي');
  assert.equal(profile.attendanceRate, 92);
  assert.equal(profile.attendanceCount, 2);
  assert.equal(profile.completedExams, 2);
  assert.equal(profile.latestScoreText, '15/20');
});
