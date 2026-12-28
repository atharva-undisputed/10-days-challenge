// task 1


let wel=document.getElementById("title");
wel.textContent="Hello DOM!";

// task 2

let para1=document.querySelector(".info");
para1.style.color="blue";
para1.style.fontSize="20px";

// task 3

let allpara=document.querySelectorAll(".info");
allpara.forEach(paragraph => {
  paragraph.style.fontWeight = 'bold';
  paragraph.style.fontStyle = 'italic';
});


// task 4

let box = document.getElementById('box');
box.innerHTML = '<b>Bold</b> text inside the box';
console.log(box.innerHTML);
console.log(box.textContent);