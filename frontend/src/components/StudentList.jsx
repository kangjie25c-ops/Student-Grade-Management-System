import React, { useState } from 'react';
import axios from 'axios';

function StudentList({ students, onDelete, onUpdate }) {

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState('');

  const getPercentage = (score, totalMarks) => {
    return ((score / totalMarks) * 100).toFixed(1);
  };

  const getStatus = (score, totalMarks) => {
    const percentage = (score / totalMarks) * 100;
    return percentage >= 50 ? '✅ Pass' : '❌ Fail';
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      onDelete(id);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditClick = (student) => {
    setEditId(student._id);
    setEditData({
      name: student.name,
      studentId: student.studentId,
      subject: student.subject,
      score: student.score,
      totalMarks: student.totalMarks
    });
    setError('');
  };


  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };


  const handleEditSubmit = async (id) => {
    setError('');

    if (Number(editData.score) > Number(editData.totalMarks)) {
      setError('Score cannot be more than Total Marks!');
      return;
    }

    try {
      const res = await axios.put(`http://localhost:5000/api/students/${id}`, editData);
      onUpdate(res.data);
      setEditId(null);
    } catch (err) {
      setError('Failed to update. Try again!');
    }
  };


  const handleCancel = () => {
    setEditId(null);
    setError('');
  };

  return (
    <div>
      <h2>Student List</h2>
      <p>Total Students: {students.length}</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {students.length === 0 ? (
        <p>No students yet. Add one above!</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id}>
                {editId === student._id ? (
                  // Edit 模式
                  <>
                    <td>
                      <input
                        name="name"
                        value={editData.name}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <input
                        name="studentId"
                        value={editData.studentId}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <input
                        name="subject"
                        value={editData.subject}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <input
                        name="score"
                        type="number"
                        value={editData.score}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td colSpan="2">
                      <input
                        name="totalMarks"
                        type="number"
                        value={editData.totalMarks}
                        onChange={handleEditChange}
                      />
                    </td>
                    <td>
                      <button
                        onClick={() => handleEditSubmit(student._id)}
                        style={{ color: 'green', marginRight: '5px' }}
                      >
                        Save
                      </button>
                      <button onClick={handleCancel} style={{ color: 'gray' }}>
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  // 正常显示模式
                  <>
                    <td>{student.name}</td>
                    <td>{student.studentId}</td>
                    <td>{student.subject}</td>
                    <td>{student.score}/{student.totalMarks}</td>
                    <td>{getPercentage(student.score, student.totalMarks)}%</td>
                    <td>{getStatus(student.score, student.totalMarks)}</td>
                    <td>
                      <button
                        onClick={() => handleEditClick(student)}
                        style={{ color: 'blue', marginRight: '5px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(student._id)}
                        style={{ color: 'red' }}
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;