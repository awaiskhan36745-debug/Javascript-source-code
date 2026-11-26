let element = document.getElementById("one");


let newElement = "<h2>mango</h2>"

// insert
element.insertAdjacentHTML("afterbegin",newElement);
element.insertAdjacentHTML("beforebegin",newElement);
element.insertAdjacentHTML("afterend",newElement);
element.insertAdjacentHTML("beforeend",newElement);