import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddStudent from './components/AddStudent';
import StudentList from './components/StudentList';
import Dashboard from './components/Dashboard';

function App() {
  const [students, setStudents] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAdd = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const handleDelete = (id) => {
    setStudents(students.filter(student => student._id !== id));
  };


  const handleUpdate = (updatedStudent) => {
    setStudents(students.map(s =>
      s._id === updatedStudent._id ? updatedStudent : s
    ));
  };

  
  const handleSearch = () => {
    setSearchError('');
    setSearchResult(null);

    if (!searchId.trim()) {
      setSearchError('Please enter a Student ID!');
      return;
    }

    const found = students.find(s =>
      s.studentId.toLowerCase() === searchId.toLowerCase()
    );

    if (found) {
      setSearchResult(found);
    } else {
      setSearchError('Student not found!');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>🎓 Student Grade Management System</h1>
      <p>Forward College — Admin Dashboard</p>
      <hr />

  
      <Dashboard students={students} />
      <hr />

   
      <h2>🔍 Search Student</h2>
      <input
        type="text"
        placeholder="Enter Student ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />
      <button onClick={handleSearch} style={{ marginLeft: '10px' }}>
        Search
      </button>

      {searchError && <p style={{ color: 'red' }}>{searchError}</p>}

      {searchResult && (
        <div style={{ border: '1px solid blue', padding: '10px', marginTop: '10px', borderRadius: '8px' }}>
          <p><strong>Name:</strong> {searchResult.name}</p>
          <p><strong>Subject:</strong> {searchResult.subject}</p>
          <p><strong>Score:</strong> {searchResult.score}/{searchResult.totalMarks}</p>
          <p><strong>Percentage:</strong> {((searchResult.score / searchResult.totalMarks) * 100).toFixed(1)}%</p>
          <p><strong>Status:</strong> {(searchResult.score / searchResult.totalMarks) * 100 >= 50 ? '✅ Pass' : '❌ Fail'}</p>
        </div>
      )}

      <hr />

  
      <AddStudent onAdd={handleAdd} />
      <hr />

   
      <StudentList
        students={students}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  );
}

export default App;