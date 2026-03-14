//Global Scope

let name = "Mariam";

function greet() {
  console.log("Hello" + name);
}
greet();
// Hello Mariam

//Function Scope

function showAge() {
  let age = 25;
  console.log(age);
}
showAge(); // 25
console.log(age); //  ❌ ReferenceError

//Block Scope

if (true) {
  let city = "Lagos";
  console.log(city); // Lagos
}
console.log(city); //❌ ReferenceError

//2

//Counter Example
function counter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3

//ii
// Private Variable Example

function createUser() {
  let password = "12345"; // private variable

  return {
    getPassword: function () {
      return password;
    },
  };
}

const user = createUser();

console.log(user.getPassword()); // 12345
console.log(user.password); // undefined

//3

// Primitive (Copied by Value)

// Primitives include:

// string

// number

// boolean

// null

// undefined

// symbol

// bigint

// Example:

let a = 20;
let b = a;

b = 30;

console.log(a); // 20
console.log(b); // 30

// Reference Type

// Example:
let person1 = {
  name: "Mary",
};

let person2 = person1;

person2.name = "John";

console.log(person1.name); // John
console.log(person2.name); // John
