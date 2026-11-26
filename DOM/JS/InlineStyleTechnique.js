let element = document.getElementById("one");

//first method
element.style.cssText="color:white ;background-color:purple";

//second method
element.setAttribute("style","background-color:red ;color:white")

//third method
element.style.backgroundColor="aqua";
element.style.color="white";