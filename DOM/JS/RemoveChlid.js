let element = document.getElementById("one");

let RemovElement1 = element.firstElementChild;
let RemovElement2 = element.firstElementChild.nextElementSibling;
let RemovElement3 = element.lastElementChild;
let RemovElement4 = element.lastElementChild.previousElementSibling;

// remove first element 
element.removeChild(RemovElement1);
// remove second element 
element.removeChild(RemovElement2);
// remove secondlast element 
element.removeChild(RemovElement4);
// remove first last 
element.removeChild(RemovElement3);
// remove the parent ussing body tag
document.body.removeChild(element)
