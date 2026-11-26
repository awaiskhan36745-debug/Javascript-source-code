console.log(window.innerHeight);
console.log(window.innerWidth);
console.log(window.outerHeight);
console.log(window.outerWidth);

let url1="https://www.google.com";
let url2="https://www.yahoo.com";
let feature= "height=500,width=500";
let element=document.getElementById("btn");
let element1=document.getElementById("btn1");

element.addEventListener('click',function(){
    window.open(url1,'web',feature);
});

element1.addEventListener('click',function(){
    window.open(url2,'web',feature);
});