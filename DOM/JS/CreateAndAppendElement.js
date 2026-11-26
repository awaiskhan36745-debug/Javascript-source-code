let element1=document.getElementById("me");

//create h2 element
let element2=document.createElement("h2");

//create h1 element 
let element3=document.createElement("h1");

// append in body
document.body.appendChild(element3)

//create text for h2 element
let text=document.createTextNode("this is me awais hadi")

//create text for h1 element
let text1=document.createTextNode("good mroning")

//appent text in element
element2.appendChild(text)

//appent text in element
element3.appendChild(text1)

//appent element in main element
element1.appendChild(element2)

//assign id to element
element2.id="awais";

//assign class to element
element2.className="hadi";


let heading1=document.getElementById("ul");
//creating elements
let heading2=document.createElement('li')
let heading3=document.createElement('li')
let heading4=document.createElement('li')
let heading5=document.createElement('li')
//append text in elements
heading2.textContent="mango";
heading3.textContent="banana";
heading4.textContent="apple";
heading5.textContent="strawberry";
//assign class
heading2.className="mangoclass";
heading3.className="bananaclass";
heading4.className="appleIdclass";
heading5.className="strawberryclass";
//assign id
heading2.id="mangoid";
heading3.id="bananaid";
heading4.id="appleid";
heading5.id="strawberryid";
//append element in parent element
heading1.appendChild(heading2);
heading1.appendChild(heading3);
heading1.appendChild(heading4);
heading1.appendChild(heading5);