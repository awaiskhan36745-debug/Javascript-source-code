let pr1 = new Promise((reslove,reject) => {
    setTimeout(() => {
        reslove(1)
    }, 2000);
})

let pr2 = new Promise((reslove,reject) => {
    setTimeout(() => {
        reslove(2)
    }, 3000);
})

let pr3 = new Promise((reslove,reject) => {
    setTimeout(() => {
        reslove(3)
    }, 4000);
})



let promiseApi = Promise.all([pr1,pr2,pr3]);
promiseApi.then((value) => {
console.log(value);

})

//if one promise is rejected if you want other fullfilled promises

// let promiseApi = Promise.allSettled([pr1,pr2,pr3]);
// promiseApi.then((value) => {
// console.log(value);
// })

//if  if you want first fullfilled promises
// let promiseApi = Promise.race([pr1,pr2,pr3]);
// promiseApi.then((value) => {
// console.log(value);

// })

// if  if you want first fullfilled promises if the first is rejected but you want other fullfilled first promise
// let promiseApi = Promise.any([pr1,pr2,pr3]);
// promiseApi.then((value) => {
// console.log(value);

// })