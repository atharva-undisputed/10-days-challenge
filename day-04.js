//  task 1

let name = prompt("enter name");
function greet(){
    console.log(`Hello, ${name}!`);
}
greet();


// task 2

function add(a,b){
    return a+b;
}
function multiply(a,b){
    return a*b;
}
// let a=5;
// let b=3;
console.log(add(5,3));
console.log(multiply(4,6));


// task 3

function isEven(n){
    if(n%2==0){
        return true;
    }
    else{
        return false;
    }
}
console.log(isEven(10));
console.log(isEven(7));


// task 4

const isEvenArrow=(n)=>n%2===0;
const square=(n)=>n*n;
console.log(isEvenArrow(8));
console.log(square(9));


// task 5

function maxOfThree(a,b,c){
    if(a>=b&&a>=c){
        return a;
    }
    else if(b>=a&&b>=c){
        return b;
    }
    else{
        return c;
    }
}
console.log(maxOfThree(10, 45, 23));


// task 6

function area(width,height=width){
    return width*height;
}
console.log(area(5));
console.log(area(5, 3));


// task 7

function isLeapYear(year){
    if(year%4==0&&year%100==0&&year%400==0){
    return true;
}
else if(year%4==0&&year%100==0){
    return false;
}
else if(year%4==0){
    return true;
}
else{
    return false;
}
}
for(let i=2000;i<=2024;i+=4){
    if(isLeapYear(i)){
        console.log(i);
    }
}


// task 8

function factorial(num){
    let ans=1;
    for(let i=1;i<=num;i++){
        ans*=i;
    }
    return ans;
}
function sumOfDigits(num){
    let sum=0;
    for(;num>0;num=Math.floor(num/10)){
        sum+=num%10;
    }
    return sum;
}
console.log(factorial(5));
console.log(factorial(0));
console.log(sumOfDigits(4567));


// task 9

let x = 10;
function showX() {
let x = 20;
console.log(x);
}
showX();
console.log(x);
if (true) {
let y = 5;
}
console.log(typeof y);

// scope of y is in if


// bonus


function calculator(a,operator,b){
    switch(operator){
        case '+':
            return a+b;
            break;
        case '-':
            return a-b;
            break;
        case '*':
            return a*b;
            break;
        case '/':
            if(b==0){
                return "Cannot divide by zero";
            }
            return a/b;
            break;    
        default:
            return "Unknown Operator";
            break;                
    }
}
console.log(calculator(10, "+", 5));
console.log(calculator(10, "-", 5));
console.log(calculator(10, "*", 5));
console.log(calculator(10, "/", 0));
console.log(calculator(10, "%", 3));
