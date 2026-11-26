let btn = document.getElementById("one");

btn.addEventListener("click",function(){
    console.log("button was clicked");
    
})
btn.addEventListener("dblclick",function(){
    console.log("button was double clicked");
    
})
btn.addEventListener("contextmenu",function(){
    console.log("right button was clicked");
    
})