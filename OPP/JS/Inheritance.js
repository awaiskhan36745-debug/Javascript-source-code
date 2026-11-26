class company{
    constructor(companyName, location){
        this.companyName = companyName;
        this.location = location;
    }
    companyDetails(){
        console.log(`Company Name: ${this.companyName}, Location: ${this.location}`);
    }
}
class employee extends company{
    constructor(companyName, location, employeeName, employeeId){
        super(companyName, location);
        this.employeeName = employeeName;
        this.employeeId = employeeId;
    }
    employeeDetails(){
        console.log(`Employee Name: ${this.employeeName}, Employee ID: ${this.employeeId}`);
    }
}
class manager extends company{
    constructor(companyName, location, employeeName, employeeId, department){
        super(companyName, location);
        this.employeeName = employeeName;
        this.employeeId = employeeId;
        this.department = department;
    }
    managerdetaii(){
         console.log(`Employee Name: ${this.employeeName}, Employee ID: ${this.employeeId} ,departemt: ${this.department}`);
    }
}
class products extends company{
    constructor(companyName, location, productName, productId){
        super(companyName, location);
        this.productName = productName;
        this.productId = productId;
    }
    productDetails(){
        console.log(`Product Name: ${this.productName}, Product ID: ${this.productId}`);
    }
}

companyobject = new company("Tech Solutions", "New York");
employeeobject = new employee("Tech Solutions", "New York", "John Doe", 12345);
managerobject = new manager("Tech Solutions", "New York", "Jane Smith", 67890, "IT");
productsobject = new products("Tech Solutions", "New York", "Laptop", 98765);

companyobject.companyDetails();
employeeobject.employeeDetails();
managerobject.managerdetaii();
productsobject.productDetails();


companyobject.companyDetails();
employeeobject.companyDetails();
managerobject.companyDetails();
productsobject.companyDetails();