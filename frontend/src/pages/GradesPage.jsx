import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import './GradesPage.css';

const GradesPage = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No token found');
          return;
        }

        const decoded = jwtDecode(token);
        const email = decoded.sub;

        const response = await axios.get(`http://localhost:8080/api/grades/student/email/${email}`);
        setGrades(response.data);
      } catch (err) {
        setError('Failed to fetch grades');
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  if (loading) return <p className="loading">Loading grades...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="grades-container">
      <h2 className="grades-title">🎓 Your Grades</h2>
      {grades.length === 0 ? (
        <p className="no-grades">No grades found.</p>
      ) : (
        <table className="grades-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Grade</th>
              <th>Remark</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((grade, index) => (
              <tr key={index}>
                <td>{grade.subject}</td>
                <td>{grade.grade}</td>
                <td>{grade.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default GradesPage;
