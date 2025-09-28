// src/components/GradeCard.jsx
import React from 'react';


const GradeCard = ({ subject, grade }) => {
  let remark = 'Average';
  if (grade >= 90) remark = 'Excellent';
  else if (grade >= 80) remark = 'Good';
  else if (grade < 70) remark = 'Needs Improvement';

  return (
    <tr>
      <td>{subject}</td>
      <td>{grade}</td>
      <td>{remark}</td>
    </tr>
  );
};

export default GradeCard;
