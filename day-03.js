// task 1

let i=1;
while(i<=10){
    console.log(i);
    i++;
}
let k=10;
while(k>0){
    console.log(k);
    k--;
}


// task 2

for(let q=2;q<=20;q+=2){
    console.log(q);
}
for(let q=1;q<=20;q++){
    if(q%2==0){
        console.log(q);
    }
}


// task 3

let sum=0;
for(let q=1;q<=100;q++){
    sum+=q;
}
console.log(sum);


// task 4

for(let q=1;q<=10;q++){
    console.log(7+" x "+ q+" =" +(7*q));
}


// task 5

let ans=1;
for(let q=1;q<=5;q++){
    ans*=q;
}
console.log(ans);


// task 6

let q=4567;
let s=0;
while(q>0){
    s+=q%10;
    q=Math.floor(q/10);
}
console.log("sum of digits: "+s);


// task 7

for(let w=1;w<=15;w++){
    if(w%3==0){
        console.log("FIZZ");
    }
    if(w%5==0){
        console.log("BUZZ");
    }
    if(w%3==0&&w%5==0){
        console.log("FIZZBUZZ");
    }
    else{
        console.log(w);
    }
}


// task 8

let arr=[];
for(let z=1;z<=5;z++){
    let str="";
    for(let j=1;j<=z;j++){
        str=str+"*"+" ";
    }
    arr.push(str);
}

for(let z=0;z<arr.length;z++){
    console.log(arr[z]);
}

// task bonus a


for(let c=1;c<=10;c++){
    if(c==5){
        continue;
    }
    if(c==9){
        break;
    }
    console.log(c);
}


// bonus b


let stri="javascript is fun";
let counter=0;
for(let t=0;t<stri.length;t++){
    if(stri.charAt(t)=='a'||stri.charAt(t)=='e'||stri.charAt(t)=='i'||stri.charAt(t)=='o'||stri.charAt(t)=='u'){
        counter++;
    }
}
console.log("vowels: "+counter);