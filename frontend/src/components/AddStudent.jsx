import React, { useState } from 'react';
import axios from 'axios';

function AddStudent({ onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    subject: '',
    score: '',
    totalMarks: ''
  });

  const [error, setError] = useState('');

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

  
    if (!formData.name || !formData.studentId || !formData.subject) {
      setError('Please fill in all fields!');
      return;
    }

    if (Number(formData.score) > Number(formData.totalMarks)) {
      setError('Score cannot be more than Total Marks!');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/students', formData);
      onAdd(res.data);
    
      setFormData({ name: '', studentId: '', subject: '', score: '', totalMarks: '' });
    } catch (err) {
      setError('Failed to add student. Try again!');
    }
  };

  return (
    <div>
      <h2>Add Student Grade</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="studentId"
          placeholder="Student ID"
          value={formData.studentId}
          onChange={handleChange}
        /><br />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
        /><br />

        <input
          type="number"
          name="score"
          placeholder="Score"
          value={formData.score}
          onChange={handleChange}
        /><br />

        <input
          type="number"
          name="totalMarks"
          placeholder="Total Marks"
          value={formData.totalMarks}
          onChange={handleChange}
        /><br />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;