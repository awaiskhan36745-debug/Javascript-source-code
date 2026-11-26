let employee = {
    name:'awais',
    id:7014,
    age:23
}
let{name,id,age}=employee;
console.log(name);
console.log(id);
console.log(age);



//change name of the object element
let employee1 = {
    name1:'hadi',
    id1:7015,
    age1:26
}
let{name1:NewName,id1:NewId,age1:NewAge}=employee1;
console.log(NewName);
console.log(NewId);
console.log(NewAge);

//nested object destructuring

let employee2 = {
    name4:'awais',
    id4:7014,
    age4:{
        Dob:2004,
        carrent:2026
    }
}
let{name4,id4,age4:{Dob,current}}=employee2;
console.log(name4);
console.log(id4);
console.log(Dob);





