// task 1

let arr=["Apple", "Banana", "Mango"];
arr.push("orange");
arr.unshift("graphes");
arr.pop();
console.log("length",arr.length);
console.log("first: ",arr[0]);
console.log("last: ",arr[arr.length-1]);
let a=1;
for(let i=0;i<arr.length;i++){
 console.log(a+". "+arr[i]);
 a++;
}


// task 2

let marks = [45, 78, 90, 62, 85];
let sum=0;
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
console.log("sum: "+sum);
console.log("average: "+sum/marks.length);


// task 3

{
  const numbers=[12, 5, 89, 34, 7];
  let max=numbers[0];
  let min=numbers[0];

  for(let i=1;i<numbers.length;i++){
    if(numbers[i]>max){
      max=numbers[i];
    }
    if(numbers[i]<min){
      min=numbers[i];
    }
  }

  console.log("Max:",max);
  console.log("Min:",min);
}


// task 4

let x=[1, 2, 3, 4, 5];
for(let i=0;i<x.length;i++){
    x[i]*=2;
}
console.log(x);

let names=["aman", "riya", "kabir"];
let upperNames = names.map(names => names.toUpperCase());
console.log(upperNames);


// task 5

{
  const nums = [10, 55, 80, 20, 65];
  const greaterThan50 = nums.filter(num => num > 50);

  const marks = [35, 78, 40, 22, 91];
  const passed = marks.filter(mark => mark >= 40);

  console.log(greaterThan50);
  console.log(passed);
}


// task 6

let cart = [199, 499, 299];
let total=cart.reduce((sum,price)=>sum+price,0);
console.log("Cart total: "+total);


// task 7

let number=[7, 9, 12, 15, 18];
for(let i=0;i<number.length;i++){
    if(number[i]%2==0){
        console.log("first even: "+number[i]);
        break;
    }
}
let fruits = ["Apple", "Banana", "Mango"];
console.log(fruits.includes("Mango"));
console.log(fruits.includes("Kiwi"));
console.log(fruits.indexOf("Banana"));
console.log(fruits.indexOf("Kiwi"));


// task 8

let numbers1 = [40, 100, 1, 5, 25, 10];
const wrongSort = [...numbers1].sort();
const ascending = [...numbers1].sort((a, b) => a - b);
const descending = [...numbers1].sort((a, b) => b - a);

  console.log(wrongSort);
  console.log(ascending);
  console.log(descending);


//   bonus a

const numbers2 = [1, 2, 2, 3, 4, 4, 5];

  const unique = numbers2.filter(function(item, index) {
    return numbers2.indexOf(item) === index;
  });

  console.log(unique)


//   bonus b

const marks1 = [35, 78, 40, 22, 91];

  const finalMarks = marks1.filter(function(mark) {
      return mark >= 40;
    })
    .map(function(mark) {
      return mark + 5;
    });

  console.log(finalMarks);