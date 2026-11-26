//promises in javascript

let help = new Promise(function(reslove,reject){
    console.log("promise complete");
    reslove(12);
})

console.log(help);
