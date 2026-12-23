// task 1

const name="Atharva";
const city="Rohtak";
let age=19;

console.log(name);
console.log(city);
console.log(age);

// task 2

console.log(`Hi, I am ${name}. I am ${age} years old and I live in ${city}.`);


// task 3

let width=8;
let height=5;
console.log("Area:"+ height*width);
console.log("Perimeter:"+ 2*(width+height));

// task 4

let c=37;
console.log("37°C="+(c*(9/5)+32)+"°F");

// task 5

let a;
console.log(typeof "hello");
console.log(typeof 946);
console.log(typeof true);
console.log(typeof a);
console.log(typeof null);
// old js bug typeof null says object

// task 6

console.log("5" + 2);
// 52 string concat
console.log("5" - 2);
// 3 converted to number
console.log("5" * "2");
// 10 convert to int
console.log(Number("abc"));
// NaN
console.log(true + 1);
// true1

// task 7

let x=10;
let y=20;
console.log("x:"+x);
console.log("y:"+y);
let temp=x;
x=y;
y=temp;
console.log("x:"+x);
console.log("y:"+y);


// task 8

let num=4567;
console.log("Last digit:"+num%10);
console.log("Without last digit:"+Math.floor(num/10));
console.log("Remainder of 7 / 2:"+7%2);
console.log("Remainder of 10 / 2:"+10%2);

// bonus task

let bill=1250;
console.log((1250/4).toFixed(2))






