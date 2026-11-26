//simple function
function sum0(a,b){
    return a+b;
}
console.log(sum0(1,2));

//another function
 let sum1 = (a,b)=>{
   console.log(a+b);
   
};
sum1(1,3);


//another function
let sum = (a,b)=> a+b;
console.log(sum(1,4));

//another function
let a=()=> console.log("hi");
a();

//another anynoumus function
let b= ()=> console.log("hello");
b();


// arrow function in eventlistener
document.addEventListener('click',()=> console.log("clicked"));

