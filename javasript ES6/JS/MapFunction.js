let arr=[1,2,3,4,5,6,7,8,9];
//using anonymous function
let result = arr.map(function(num){
  return num*3;
});
console.log(result);

//using arrow function
let result1 = arr.map((num) => num*4);
console.log(result1);
