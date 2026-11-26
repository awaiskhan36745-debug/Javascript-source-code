let day = ()=> console.log("good morning");
let night = ()=> console.log("good night");

function massage(a,call){
    console.log(a);
    call();
};

massage("9pm",day);
massage("12pm",night);
massage("3am",function(){
    console.log("good evening");
});