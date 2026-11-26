let element = document.getElementById("one");
//clone the element
let cloneElement = element.cloneNode(true);
//assign id
cloneElement.id="awais";
//assign class
cloneElement.className="hadi";

//apend in body 
document.body.appendChild(cloneElement)
