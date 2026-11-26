let element = document.getElementById("one");
//add class to element
element.classList += "color";
//acces the element classes
let classlist=element.classList;
console.log(classlist);
//acces the array element of classes array
for(let classname of element.classList){
    console.log(classname);
}
//another way to add class to element
element.classList.add("square");
//another way to remove class to element
element.classList.remove("square");
//replace the class with another class
element.classList.replace("color","square");
//check the class existance
let existance=element.classList.contains("color");
console.log(existance);
