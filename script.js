const person = {
firstName: "John",
lastName: "Doe",
age: 50,
eyeColor: "blue",

};
person.nationality = 'English';
let x = "firstName";
let y = "age";
document.getElementById('demo').innerHTML = 
person[x] + " is " + person.nationality;



