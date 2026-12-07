var Name = "Arav";


console.log("Name: " + Name + ", Cgpa: " + Cgpa);
console.log();

const prompt =require("prompt-sync")();
var Cgpa = prompt("Enter your marks: ");
if (Cgpa >= 9) {
var grade= "O";}
else if (Cgpa >= 8.8) {
var grade= "A+";}
else if (Cgpa >= 8) {
var grade= "A";}
else if (Cgpa >= 7) {
var grade= "B";}
else {
var grade= "C";}
console.log("Grade: " + grade);