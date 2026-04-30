import React from 'react';

function Dashboard({ students }) {


  const failedStudents = students.filter(s => (s.score / s.totalMarks) * 100 < 50);


  const passedStudents = students.filter(s => (s.score / s.totalMarks) * 100 >= 50);

 
  const averageScore = students.length === 0 ? 0 :
    (students.reduce((total, s) => total + (s.score / s.totalMarks) * 100, 0) / students.length).toFixed(1);

 
  const highestScore = students.length === 0 ? 0 :
    students.reduce((max, s) => {
      const percentage = (s.score / s.totalMarks) * 100;
      return percentage > max ? percentage : max;
    }, 0).toFixed(1);

  const lowestStudent = students.length === 0 ? null :
    students.reduce((min, s) => {
      const percentage = (s.score / s.totalMarks) * 100;
      const minPercentage = (min.score / min.totalMarks) * 100;
      return percentage < minPercentage ? s : min;
    }, students[0]);


  const subjectFailCount = students.reduce((acc, s) => {
    const percentage = (s.score / s.totalMarks) * 100;
    if (percentage < 50) {
      acc[s.subject] = (acc[s.subject] || 0) + 1;
    }
    return acc;
  }, {});

  const strugglingSubject = Object.keys(subjectFailCount).length === 0 ? 'None' :
    Object.keys(subjectFailCount).reduce((a, b) =>
      subjectFailCount[a] > subjectFailCount[b] ? a : b
    );

  return (
    <div>
      <h2>📊 Dashboard</h2>

      {students.length === 0 ? (
        <p>No data yet. Add students to see statistics!</p>
      ) : (
        <>
          {/* Summary Cards */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <div style={{ border: '1px solid green', padding: '10px', borderRadius: '8px' }}>
              <h3>✅ Passed</h3>
              <p style={{ fontSize: '24px' }}>{passedStudents.length}</p>
            </div>

            <div style={{ border: '1px solid red', padding: '10px', borderRadius: '8px' }}>
              <h3>❌ Failed</h3>
              <p style={{ fontSize: '24px' }}>{failedStudents.length}</p>
            </div>

            <div style={{ border: '1px solid blue', padding: '10px', borderRadius: '8px' }}>
              <h3>📈 Average</h3>
              <p style={{ fontSize: '24px' }}>{averageScore}%</p>
            </div>

            <div style={{ border: '1px solid orange', padding: '10px', borderRadius: '8px' }}>
              <h3>🏆 Highest</h3>
              <p style={{ fontSize: '24px' }}>{highestScore}%</p>
            </div>
          </div>

          {/* Struggling Subject */}
          <div style={{ border: '1px solid purple', padding: '10px', borderRadius: '8px', marginBottom: '20px' }}>
            <h3>⚠️ Struggling Subject</h3>
            <p style={{ fontSize: '20px' }}>{strugglingSubject}</p>
          </div>

          {/* Failed Students List */}
          {failedStudents.length > 0 && (
            <div>
              <h3>❌ Students Below 50%</h3>
              <ul>
                {failedStudents.map(s => (
                  <li key={s._id}>
                    {s.name} — {s.subject} — {((s.score / s.totalMarks) * 100).toFixed(1)}%
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Lowest Student */}
          {lowestStudent && (
            <div>
              <h3>📉 Needs Most Attention</h3>
              <p>{lowestStudent.name} — {lowestStudent.subject} — {((lowestStudent.score / lowestStudent.totalMarks) * 100).toFixed(1)}%</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;