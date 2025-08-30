import React from 'react';
import StudentCard from './StudentCard';

// Sample student data
const students = [
  {
    name: "Alice",
    age: 22,
    course: "Computer Science",
    isGraduated: true,
    skills: ["React", "Python", "JavaScript"],
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Bob",
    age: 20,
    course: "Mechanical Engineering",
    isGraduated: false,
    skills: ["CAD", "Matlab", "C++"],
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Charlie",
    age: 23,
    course: "Mathematics",
    isGraduated: true,
    skills: ["Statistics", "Python", "Excel"],
    image: "https://randomuser.me/api/portraits/men/44.jpg"
  }
];

const StudentList = () => {
  return (
    <div className="student-list">
      {students.map((student, index) => (
        <StudentCard key={index} {...student} />
      ))}
    </div>
  );
};

export default StudentList;
