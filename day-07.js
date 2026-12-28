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


// task 5

box.classList.add('highlight');
console.log(box.classList.contains('highlight'));
let secondSkill = document.querySelectorAll('#skills li');
secondSkill[1].classList.add('highlight');


// task 6

let mdnLink = document.getElementById('link');
mdnLink.textContent = 'Open MDN Docs';
mdnLink.href = 'https://developer.mozilla.org';
mdnLink.target = '_blank';
console.log(mdnLink.href);

// task 7


let skillsListItems = document.querySelectorAll('#skills li');
skillsListItems.forEach((item,index)=>{
  item.textContent=`${index + 1}. ${item.textContent}`;
});


// task 8


let name = document.getElementById('nameInput');
name.value = 'Aman';
console.log(name.value);
console.log(skillsListItems.length);
console.log(skillsListItems[skillsListItems.length - 1].textContent);


// bonus


document.querySelectorAll("#skills li").forEach((item) => {
  item.classList.add("highlight");
});
document.title = "Day 7 - DOM Practice";
const link = document.querySelector("#link");
link.removeAttribute("href");
