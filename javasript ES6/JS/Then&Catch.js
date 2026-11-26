//promise fullfilled
let promise1 = new Promise(function(resolve,reject) {
    console.log("promise is pendding");
    setTimeout(() => {
    resolve(true);
    console.log("promise is fullfilled");
    }, 3000);
    
    });

    promise1.then((value)=> {console.log(value) })



    //promise rejected
let promise2 = new Promise(function(resolve,reject) {
    console.log("promise is pendding");
    setTimeout(() => {
    reject(true);
    // console.log(new Error("402 error"));
    
    }, 3000);
    
    });
    promise2.then((value) =>{console.log(value) } , (error) => {"error in promise two"})
    promise2.catch((error) =>{console.log("error is caught") })

    console.log(promise1);
    console.log(promise2);
    