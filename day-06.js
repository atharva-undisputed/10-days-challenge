//  task 1

const student = {
name: "Riya",
age: 20,
course: "CS",
marks: { html: 80, css: 75, js: 90 },
};
console.log(student.name);
console.log(student.marks.js);
console.log(student["course"]);

delete student.course;
student.city="Pune";
console.log(student);
