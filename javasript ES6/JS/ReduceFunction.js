let arr=[1,2,3,4,5,6,7,8];

//reduce function using arrow function
// let result = arr.reduce((val1,val2) => val1+val2)
// console.log(result);

//reduce function using anonymous function
// let result = arr.reduce(function(val1,val2){
//     return val1+val2;
// })
// console.log(result);

function reduce(val1,val2){
    return val1+val2
}
let result = arr.reduce(reduce);
console.log(result);
