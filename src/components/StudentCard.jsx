import React from 'react';

const StudentCard = ({ name, age, course, isGraduated, skills, image }) => {
  return (
    <div className="student-card">
      <img src={image} alt={name} className="student-image" />
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
      <p>Status: {isGraduated ? "🎓 Graduated" : "❌ Still Studying"}</p>
      <h4>Skills:</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentCard;
