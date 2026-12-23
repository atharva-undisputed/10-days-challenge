// task 1


let age=17;
if(age>=18){
    console.log("Eligible to vote");
}
else{
    console.log("Not Eligible to vote");
}

// task 2

// let number=-5;
// let number=0;
let number=8;
if(number>0){
    console.log("positive");
}
else if(number<0){
    console.log("negative");
}
else{
    console.log("zero");
}


// task 3

let marks=92;
// let marks=82;
// let marks=55;
// let marks=30;
if(marks>=90){
    console.log("A");
}
else if(marks>=75){
    console.log("B");
}
else if(marks>=50){
    console.log("C");
}
else{
    console.log("Fail");
}

// task 4

let year=2024;
// let year=1900;
// let year=2000;
if(year%4==0&&year%100==0&&year%400==0){
    console.log(year+"is a leap yr");
}
else if(year%4==0&&year%100==0){
    console.log(year+"is not a leap yr");
}
else if(year%4==0){
    console.log(year+"is a leap yr");
}
else{
    console.log(year+"is not a leap yr");
}


// task 5

let a=15;
let b=42;
let c=27;
if(a>=b&&a>=c){
    console.log("largest"+a);
}
else if(b>=a&&b>=c){
    console.log("largest"+b);
}
else{
    console.log("largest"+c);
}

// task 6


let day=1;
// let day=7;
// let day=9;

switch(day){
    case 1:
    console.log("Monday");
    break;
    case 2:
    console.log("Tuesday");
    break;
    case 3:
    console.log("Wednesday");
    break;
    case 4:
    console.log("Thursday");
    break;
    case 5:
    console.log("Friday");
    break;
    case 6:
    console.log("Saturday");
    break;
    case 7:
    console.log("Sunday");
    break;
    default:
    console.log("Invalid day");
    break;
}


// task 7

let n=7;
// let n=10;
if(n%2==0){
    console.log(n+" is even");
}
else{
    console.log(n+" is odd");
}

// task 8


console.log(5 == "5");
// true
console.log(5 === "5");
// false
console.log(0 == false);
// true
console.log(null == undefined);
// true
console.log(null === undefined);
// false
console.log(NaN === NaN);
// false
console.log(NaN==NaN);
// false

console.log(Boolean(0), Boolean(""), Boolean("hello"), Boolean([]), Boolean(null),
Boolean(undefined), Boolean("0"));
// f,f,t,t,f,f,t

// null==undefined and nan==nan surprised



// bonus a

let enteredUser = "admin"; 
let enteredPass = "1234";
let inputenteredUser=prompt("enter user");
let inputenteredPass=prompt("enter pass");
if(inputenteredUser==enteredUser){
    console.log("Welcome, admin!");
}
else{
    console.log("Wrong username or password");
}


// bonus b

let ages=8;
// let ages=30;
// let ages=65;
if(ages<=12||ages>=60){
    console.log("50% discount");
}
else{
console.log("no discount");
}

