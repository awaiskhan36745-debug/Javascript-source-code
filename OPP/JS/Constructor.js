class Employee{
    constructor(address){
        this.aw= address;
        console.log("constructor called");
        
    }
     data(a,b,c,d) {
        this.firstname = a;
        this.lastname = b;
        this.age = c;
        this.sallary = d;
        alert("firstName : " + this.firstname +" lastName : " + this.lastname + " age : " +this.age + " sallary : " + this.sallary +" address : " + this.aw) 
        
    }
} 

let employeeObject1 = new Employee("timergara");
let employeeObject2 = new Employee();
let employeeObject3 = new Employee();
employeeObject1.data("awais","ahmad",19,1900);
