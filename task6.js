// Given an array of student objects, print each student’s name and marks.

// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]

let person = [
    { name: "John", marks: 85 },
    { name: "Alice", marks: 90 }
];
for(const per of person) {
console.log(per.name + " Scored " + per.marks);
}

