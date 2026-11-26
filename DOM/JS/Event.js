// function btnclick(){
//     alert("button was click")
// }
let button1 = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let button3 = document.getElementById("btn3");

// add event lestner with simple fuction
function buttonclick1(){
    alert("button was click")
}
function buttonclick2(){
    alert("button was click")
}
button1.addEventListener("click",buttonclick1);
button2.addEventListener("click",buttonclick2);

// add event lestenr with anoynois function
button3.addEventListener("click",function(){
    document.body.style.backgroundColor="aqua";
})
button3.addEventListener("mouseleave",function(){
    document.body.style.backgroundColor="white";

})