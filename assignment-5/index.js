
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

for(let i=0; i<students.length; i++)
{
    console.log(students[i]);
}

const result = students.map((student)=> {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

console.log(result);

const mernStudents  = students.filter((student)=> {
    return student.course === "MERN Stack"
})

console.log(mernStudents );

const studentsAbove75 = students.filter((student)=> {
    return student.marks> 75;
});

console.log(studentsAbove75);

const studentData = students.find((student)=> {
    return student.id === 3;
});

console.log(studentData);

const sortStudents = students.sort((a,b)=> {
    return b.marks - a.marks;
});

console.log(sortStudents);

const upperCaseNames = students.map((student)=> {
    return student.name.toUpperCase();
});

console.log(upperCaseNames);