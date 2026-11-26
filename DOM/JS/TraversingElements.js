let element1=document.getElementById("me").parentElement;
let element2=document.getElementById("me");
let element3=document.getElementById("hello");
console.log(element1);
console.log(element2);
// to acces the first chlid element
console.log(element3.firstElementChild);
// to acces the second chlid element
console.log(element3.firstElementChild.nextElementSibling);
// to acces the last chlid element
console.log(element3.lastElementChild);
// to acces the second last chlid element
console.log(element3.lastElementChild.previousElementSibling);

// to change the innerhtml text of first chlid element
element3.firstElementChild.innerHTML="first";
// to change the innerhtml text of second chlid element
element3.firstElementChild.nextElementSibling.innerHTML="second";
// to change the innerhtml text of last chlid element
element3.lastElementChild.innerHTML="forth";
// to change the innerhtml text of second last chlid element
element3.lastElementChild.previousElementSibling.innerHTML="third";









