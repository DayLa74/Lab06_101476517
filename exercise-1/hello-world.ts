/*
function greeter(name: string) {
    return "Hello " + name;
}

let user = "John";

console.log(greeter(user));
*/

let greeter = (firstName: string, lastName: string) => {
    return `Hello ${firstName} ${lastName}`;
}

let firstName = "John";
let lastName = "Smith";

console.log(greeter(firstName, lastName));