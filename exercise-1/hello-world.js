/*
function greeter(name: string) {
    return "Hello " + name;
}

let user = "John";

console.log(greeter(user));
*/
var greeter = function (firstName, lastName) {
    return "Hello ".concat(firstName, " ").concat(lastName);
};
var firstName = "John";
var lastName = "Smith";
console.log(greeter(firstName, lastName));
