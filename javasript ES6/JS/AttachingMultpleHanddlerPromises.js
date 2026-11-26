
let pr1 = new Promise((reslove,reject)=>{
console.log("pending");

setTimeout(() => {
    reslove(true);
    console.log("complete");
    
}, 3000);

});
pr1.then((value) =>{
    console.log(value);
    
})
pr1.then((value) =>{
    console.log(value);
    
})
pr1.then((value) =>{
    console.log(value);
    
})
pr1.then((value) =>{
    console.log(value);
    
})