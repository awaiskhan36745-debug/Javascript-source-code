let element = document.getElementById("one");

let ReplaceElement1 = document.createElement("li");
ReplaceElement1.textContent="i am first replace element";
let ReplaceElement2 = document.createElement("li");
ReplaceElement2.textContent="i am second replace element";
let ReplaceElement3 = document.createElement("li");
ReplaceElement3.textContent="i am third replace element";
let ReplaceElement4 = document.createElement("li");
ReplaceElement4.textContent="i am fourth replace element";

let element1 = element.firstElementChild;
let element2 = element.firstElementChild.nextElementSibling;
let element3 = element.lastElementChild.previousElementSibling;
let element4 = element.lastElementChild;
//replace with first element
element.replaceChild(ReplaceElement1,element1);
//replace with second element
element.replaceChild(ReplaceElement2,element2);
//replace with second last element
element.replaceChild(ReplaceElement3,element3);
//replace with last element
element.replaceChild(ReplaceElement4,element4);