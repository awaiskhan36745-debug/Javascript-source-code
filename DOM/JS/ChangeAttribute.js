let element = document.getElementById("one");

//set attribute classname
element.setAttribute("class","class-one")

//get  class attribute  
let classValue = element.getAttribute("class")
console.log(classValue);

//remove class atrribute
element.removeAttribute("class")

//check the attribute exist or not
let check = element.hasAttribute("class")
console.log(check);

