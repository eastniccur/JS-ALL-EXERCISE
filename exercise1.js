let studentName = "John Doe";
let age= 20;
let country = "USA";
let course = "Computer Science";
let paidFees = true;
function checkEligibility(studentName, age, country, course, paidFees) {
    if (age >= 18 && paidFees) {
     return `${studentName} is eligible to join the ${course} course.`;

    } else {
        return `${studentName} is not eligible to join the ${course} course.`;
    }
}
console.log(checkEligibility(studentName, age,country, course, paidFees));