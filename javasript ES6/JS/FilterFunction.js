
let arr=[1,3,44,23,55,66,5,78,8,9,43];
//filter funtion using arrow function
 let result = arr.filter(num => num<10)
 console.log(result);

//filter funcrtion using anonymous function
 let result1 = arr.filter(function(num1){
    return num1<40;
 });
 console.log(result1);

 //filter by name
 let arr1=[{name:"awais",
    department:"cs"},
    {name:"ahmad",
    department:"it"},
    {name:"hadi",
    department:"cs"},
    {name:"talha",
    department:"se"},
];
let result2=arr1.filter(num  => num.department=="cs" );
console.log(result2);


 
 
