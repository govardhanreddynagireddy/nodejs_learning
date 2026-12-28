const express = require('express');
const app = express();
const students = require('./student.json');

app.get('/student', (req, res) => {
    const course = req.query.course;

    let filteredStudents = students;

    if (course) {
        filteredStudents = students.filter(
            (student) => student.course.toLowerCase() === course.toLowerCase()
        );
    }

    res.json(filteredStudents);
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});