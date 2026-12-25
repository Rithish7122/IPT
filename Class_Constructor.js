//Level 1 – Understand classes and constructors
//Task 1 – Student details
//Create a class called Student
/*class Student{

    constructor(name, age){
        this.name=name;
        this.age=age;
    }
    display(){
        console.log('Student name:', this.name);
        console.log('Student age:', this.age)
    }
}
let student=new Student('arun', 23)
console.log(student)
student.display()*/

//Task 2 – Employee details
//Create a class called Employee.
/*class Employee{

    constructor(name,ID,department){
        this.Employeename=name;
        this.EmployeeID=ID;
        this.Employeedepartment=department;
    }
    display(){
        console.log('Employee Name:',this.Employeename);
        console.log('Employee ID:', this.EmployeeID);
        console.log('Employee Department:', this.Employeedepartment);
    }
}
let details1=new Employee('Ravi',101,'QA')
let details2=new Employee('Raghu',102,'Trainer')
details1.display()
details2.display()*/

//Task 3 – Mobile details
//Create a class called Mobile
/*class Mobile{

    constructor(brand,model,price){
        this.brand=brand;
        this.model=model;
        this.price=price;
    }
    display(){
        console.log('Brand:',this.brand)
        console.log('Model:',this.model);
        console.log('Price:$',this.price);
    }
}
let mobile1= new Mobile('Apple','Iphone 12',50000)
let mobile2= new Mobile('Samsung','Flip',60000)
let mobile3= new Mobile('Apple','Iphone 18 Pro',150000)
mobile1.display()
mobile2.display()
mobile3.display()*/

//Task 4 – Car details
//Create a class called Car
/*class Car{

    constructor(brand,color,year){
        this.brand=brand;
        this.color=color;
        this.year=year;
    }
    display(){
        console.log('Brand:',this.brand);
        console.log('Color:', this.color);
        console.log('Year:',this.year);
    }
}
let car1= new Car('Audi','Black',2025)
let car2= new Car('BMW','Blue',2026)
car1.display()
car2.display()*/

//Task 5 – Laptop details
//Create a class called Laptop.
/*class Laptop{

    constructor(brand,RAM,processor){
        this.brand=brand;
        this.ram=RAM;
        this.processor=processor;
    }
    display(){
        console.log('Brand:',this.brand);
        console.log('RAM:',this.ram+'GB');
        console.log('Processor:',this.processor);
    }
}
let detail1= new Laptop('Apple',512,'M5')
let detail2= new Laptop('Acer',32,'Intel I5')
let detail3= new Laptop('Dell',64,'Intel I7')
detail1.display()
detail2.display()
detail3.display()*/

//Level 2 – Class with methods
//Task 6 – Calculator
//Create a class called Calculator
/*class Calculator{

    constructor(a,b){
        this.a=a;
        this.b=b;
    }
    addition(){
        console.log('a+b=',this.a+this.b)
    }
    subtraction(){
        console.log('a-b=',this.a-this.b)
    }
    multiplication(){
        console.log('a*b=',this.a*this.b)
    }
    division(){
        console.log('a/b=',this.a/this.b)
    }
}
let Calc=new Calculator(20,10)
Calc.addition()
Calc.subtraction()
Calc.multiplication()
Calc.division()*/

//Task 7 – Employee salary
//Create a class called Salary
/*class Salary{

    constructor(name,basicsalary){
        this.name=name;
        this.salary=basicsalary;
        this.bonus=0;
    }
    calculateBonus(){
        this.bonus=this.salary*10/100
        return this.bonus;
    }
    totalSalary(){
        this.calculateBonus()
        console.log('Employee Name:',this.name);
        console.log('Employee Salary:$',this.salary);
        console.log('Employee Bonus:$',this.bonus)
        console.log('Total Salary:',this.salary+ this.bonus)
    }
}
let details= new Salary('Arun',25000)
details.totalSalary()*/

//Task 8 – Bank account
//Create a class called BankAccount
/*class BankAccount{

    constructor(accountname,balance,deposit,withdraw){
        this.name=accountname;
        this.balance=balance;
        this.deposit=deposit;
        this.withdraw=withdraw;
        this.Abalance=0;
    }
    Deposit(){
        this.Abalance=this.balance+this.deposit; //10000+20000
        return this.Abalance;  //30000
    }
    Withdraw(){
        this.Deposit()
        if(this.Abalance>=this.withdraw){    //30000>=35000
            this.Abalance=this.Abalance-this.withdraw
            return true;
        }else{
            console.log('Insufficient balance');
            return false;
        }
    }
    checkbalance(){
        this.Deposit()
        let result=this.Withdraw()
        if(result===false){
            return;
        }
        console.log('Account holdername:', this.name)
        console.log('Initial Balance:$',this.balance)
        console.log('Deposit:$',this.deposit)
        console.log('Withdraw:$',this.withdraw)
        console.log('Available balance:$',this.Abalance)
    }
}
let balance=new BankAccount('Ravi',10000,20000,35000)
balance.checkbalance()*/

//Task 9 – Product details
//Create a class called Product.
/*class Product{

    constructor(pname,price){
        this.name=pname;
        this.price=price;
        this.dprice=0
    }
    applyDiscount(){
        if(this.name=='Iphone 18'){
            this.dprice=this.price*10/100;
            return this.dprice;
        }else{
            console.log('Product unavailable');
            return false;
        }
    }
    finalPrice(){
        let Pname=this.applyDiscount()
        if(Pname===false){
            return;
        }
        console.log('Product Name:',this.name);
        console.log('Price:$',this.price);
        console.log('Discount 10%:',this.dprice);
        console.log('Final Price:$',this.price-this.dprice)
    }
}

let product= new Product('Iphone 18',150000)
product.finalPrice()*/

//Task 10 – Rectangle calculation
//Create a class called Rectangle
/*class Rectangle{

    constructor(length,width){
        this.length=length;
        this.width=width;
        this.area=0;
        this.perimeter=0;
    }
    calculateArea(){
        this.area=this.length*this.width;
        return this.area;
    }
    calcuatePerimeter(){
        this.calculateArea()
        this.perimeter=2*(this.length+this.width)
        console.log('Length:',this.length)
        console.log('Width:',this.width)
        console.log('Area:',this.area)
        console.log('Perimeter:',this.perimeter)
    }
}
let result= new Rectangle(10,5)
result.calcuatePerimeter()*/

//Level 3 – Classes with loops and conditions
//Task 11 – Multiple students
//Create a class called Student
/*class Student{

    constructor(name,mark){
        this.name=name;
        this.mark=mark;
    }
}
let S1= new Student('Arun',85)
let S2= new Student('Bala',65)
let S3= new Student('Chandru',95)
let S4= new Student('Deepak',70)
let S5= new Student('Eeswar',75)
let students=[S1,S2,S3,S4,S5]

for(i=0;i<students.length;i++){
    if(students[i].mark>70){
        console.log(students[i].name,'-',students[i].mark);
    }
}*/

//Task 12-Product price filter
//Create a class called Product
/*class Product{

    constructor(name,price){
        this.name=name;
        this.price=price;
    }
}
let P1=new Product('Watch',1500)
let P2=new Product('Phone',2000)
let P3=new Product('Kettle',900)
let P4=new Product('Bag',500)
let P5=new Product('Dyer',1100)
let products=[P1,P2,P3,P4,P5]

for(let i=0;i<products.length;i++){
    if(products[i].price>1000){
        console.log(products[i].name+'-'+products[i].price)
    }
}*/

//Task 13 – Browser management
//Create a class called Browser
/*class Browser{

    constructor(name,version){
        this.name=name;
        this.version=version;
    }
}
let B1=new Browser('Firefox',1.01)
let B2=new Browser('Safari',27.01)
let B3=new Browser('Edge',21.05)
let B4=new Browser('Chrome',7.8)
let B5=new Browser('Webkit',1.5)
let browsers=[B1,B2,B3,B4,B5]
let status= false;

/*for(let i=0;i<browsers.length;i++){
    if(browsers[i].name=='Chrome'){
        console.log('Chrome browser exist')
    }
}

for(i=0;i<browsers.length;i++){
    if(browsers[i].name==='Chrome'){
        status= true;
    }
}
if(status===true){
    console.log('Chrome browser exist')
}else{
    console.log('browser not exist')
}*/

//Task 14 – Class with try-catch
//Create a class called BankAccount
/*class BankAccount{

    constructor(accountname,balance,withdraw){
        this.name=accountname;
        this.balance=balance;
        this.withdraw=withdraw;
    }
    withdrawAmount(){
        try{
            if(this.balance<this.withdraw){
                throw new Error('Insufficient balance')
            }
            console.log('Account holdername:',this.name)
            console.log('Withdrawal:$',this.withdraw)
            console.log('Available Balance:$',this.balance-this.withdraw)
        }catch(error){
            console.log(error.message)
        }
    }
}

let balance=new BankAccount('Arun',5000,6000)
balance.withdrawAmount()*/

//Task 15 – Employee management system
//Create a class called Employee
/*class Employee{
    //Constructor accepts employee ID, name, department and salary
    constructor(id,name,department,salary){
        this.id=id;
        this.name=name;
        this.department=department;
        this.salary=salary;
    }
    displayDetails(employees){
        for(let i=0;i<employees.length;i++){
            console.log(employees[i])
        }
    }
    findbyDepartment(employees,department){
        for(let i=0;i<employees.length;i++){
            if(employees[i].department==department){
                console.log(employees[i])
            }
        }
    }
    findHighSalary(employees){
        for(let i=0;i<employees.length;i++){
            if(employees[i].salary>30000){
                console.log(employees[i])
            }
        }
    }

}
//Create five employee objects and Store them in an array
let E1=new Employee('101','Arun','QA',35000)
let E2=new Employee('102','Bala','Support',20000)
let E3=new Employee('103','Chandru','QA',20000)
let E4=new Employee('104','Deepak','QA',32000)
let E5=new Employee('105','Eswar','SQA',40000)
let employees=[E1,E2,E3,E4,E5]
console.log('----------Employee Details-----------')
E1.displayDetails(employees)
console.log('----------Employees By Department-----------')
E1.findbyDepartment(employees,'QA')
console.log('----------Employee By Salary-----------')
E1.findHighSalary(employees)*/

