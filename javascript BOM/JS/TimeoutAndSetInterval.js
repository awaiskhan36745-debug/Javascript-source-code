let element = document.getElementById("btn");


let element1=function awais(){
    console.log("good morning");
    
};

// setTimeout(element1, 3000);
element.addEventListener("click", function(){
    clearTimeout(element1);
});


//setInterval
 let element2=setInterval(element1, 3000);

 element.addEventListener("click", function(){
    clearTimeout(element2);
});




