let btn=document.getElementById("one");

function firstclick() {
    console.log("firstclick");
    
}
function secondclick() {
    console.log("secondclick");
    
}

btn.addEventListener("click",firstclick);
btn.addEventListener("dblclick",secondclick);


btn.removeEventListener("click",firstclick)