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