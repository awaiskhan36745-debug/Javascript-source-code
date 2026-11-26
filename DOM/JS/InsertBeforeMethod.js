let element=document.getElementById("list");

let element1=document.createElement("li");
let element2=document.createElement("li");
let element3=document.createElement("li");
let element4=document.createElement("li");

let position=element.firstElementChild;
let position1=element.firstElementChild.nextElementSibling;
let position2=element.lastElementChild;
let position3=element.lastElementChild.previousElementSibling;

element1.textContent="mango by Dom";
element2.textContent="apple by Dom";
element3.textContent="banana by Dom";
element4.textContent="orange by Dom";




element.insertBefore(element1,position);
element.insertBefore(element2,position1);
element.insertBefore(element4,position2);
element.insertBefore(element3,position3);

