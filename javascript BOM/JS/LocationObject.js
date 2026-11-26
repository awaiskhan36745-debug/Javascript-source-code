let element = document.getElementById("btn");
element.addEventListener("click", function() {
    window.location="https://www.google.com";


    location.assign("https://www.google.com"); //saved in history



    location.replace("https://www.google.com"); //not saved in history


    location.reload(); //reload the page
});

console.log(location.href);
console.log(location.protocol);
console.log(location.pathname);
