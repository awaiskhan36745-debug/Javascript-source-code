//simple array distructuring
arr1=["awais","hadi",23];

let[firstName,LastName,age]=arr1;

console.log(firstName);
console.log(LastName);
console.log(age);

//nested array desturturing 
arr2=["anfal","khan",25,["CS",7014]]

let[FirstName1,LastName1,age1,[department,id]]=arr2;
console.log(FirstName1);
console.log(LastName1);
console.log(age1);
console.log(department);
console.log(id);

//array distructuring in function
function awais(){
    return["talha","khan",50];
}
let[firstName3,LastName3,age3]=awais();
console.log(firstName3);
console.log(LastName3);
console.log(age3);


