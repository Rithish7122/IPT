//1.Create an object 
/*name: Rithish, age: 26, department: QA, salary: 25000*/

/*let details={
    name:'Rithish',
    age:26,
    department:'QA',
    salary: 25000
}
console.log(details)*/

//2.Access object properties
/*let employee = {
    name: "Ravi",
    age: 25,
    department: "Testing"
};
console.log(employee.name)*/

//3.Print all object values
//Print all four values individually.
/*let student = {
    name: "Arun",
    age: 22,
    city: "Coimbatore",
    course: "JavaScript"
};
console.log(student.name)
console.log(student.age)
console.log(student.city)
console.log(student.course)*/

//4.Update an object property
//Update the salary to 30000 and print the object.
/*let employee = {
    name: "Ravi",
    salary: 20000
};
employee.salary=30000;
console.log(employee)*/

//5.Add a new property
//Add a new property called department with the value "Quality".
/*let employee = {
    name: "Kumar",
    age: 25
};
employee.department='Quality';
console.log(employee)*/

//6.Delete a property
//Delete the city property.
/*let employee = {
    name: "Arun",
    age: 25,
    city: "Chennai"
};
delete employee.city;
console.log(employee)*/

//7.Check whether a property exists
//Check whether the department property exists. using if condition
/*function details(){
    let employee = {
    name: "Rithish",
    age: 26,
    department: "QA"
};

if("department" in employee ){
    console.log("department exist")
}else{
    console.log("department does not exist")
}
}
details()*/

//8.Check employee age
//If age is 18 or above, print "Eligible"; otherwise print "Not Eligible".
/*let employee = {
    name: "Ravi",
    age: 17
};
if(employee.age>=18){
    console.log("Eligible");
}else{
    console.log("Not Eligible")
}*/

//9.Check salary
//If salary is greater than 30000, print "High Salary"; otherwise print "Low Salary".
/*let employee = {
    name: "Arun",
    salary: 45000
};
if(employee.salary>30000){
    console.log("High Salary")
}else{
    console.log("Low Salary")
}*/

//10.Check login credentials
//Check whether the username is "Admin" and password is "admin123"
/*let user = {
    username: "Admin",
    password: "admin123"
};
if(user.username=="Admin" && user.password=="admin123"){
    console.log("Login Successful")
}else{
    console.log("Incorrect credentials")
}*/

//11.Print all keys
//Print all property names using a for...in loop
/*let employee = {
    name: "Rithish",
    age: 26,
    department: "QA",
    city: "Coimbatore"
};

for(key in employee){
    console.log(key)
}*/

//12.Print all values
//Using the same employee object, print all property values using a for...in loop.
/*let employee = {
    name: "Rithish",
    age: 26,
    department: "QA",
    city: "Coimbatore"
};

for(key in employee){
    console.log(employee[key])
}*/

//13.Print key and value
//Use a for...in loop.
/*let employee = {
    name: "Rithish",
    age: 26,
    department: "QA",
    city: "Coimbatore"
};

for(key in employee){
    console.log(key+':'+employee[key])
}*/

//14.Count object properties
//Count how many properties are present.
/*let employee = {
    name: "Ravi",
    age: 25,
    department: "Testing",
    city: "Chennai",
    salary: 30000
};
let count=0;
for(key in employee){
    count++;
}
console.log("Total Properties:", count)*/

//15.Find a particular value
//Using a loop, check whether "QA" exists among the object values.
/*let employee = {
    name: "Arun",
    age: 25,
    department: "QA",
    city: "Coimbatore"
};
let found=false

for(key in employee){
    if(employee[key]=="QA"){
        found=true;
        break;
    }
}
if(found){
    console.log("QA exist")
}else{
    console.log("QA does not exist")
}*/

//16.Array of objects
//Create an array containing 3 employee objects: 
/*let employees = [
    {name: "Ravi", age: 25, salary: 25000},
    {name: "Arun", age: 28, salary: 35000},
    {name: "Kumar", age: 24, salary: 20000}
];
//Print all employee names using a for loop
for(employee of employees){
    console.log(employee.name)
}*/

//17.Find employees with high salary
//Using the same array, print employees whose salary is greater than 25000.
/*let employees = [
    {name: "Ravi", age: 25, salary: 25000},
    {name: "Arun", age: 28, salary: 35000},
    {name: "Kumar", age: 24, salary: 20000}
];
for(employee of employees){
    if(employee.salary>25000){
        console.log("Name:",employee.name,"; "+"Salary:",employee.salary)
    }
}*/

//18.Find a particular employee
//Find the employee whose name is "Arun" and print his salary.
/*let employees = [
    {name: "Ravi", age: 25, salary: 25000},
    {name: "Arun", age: 28, salary: 35000},
    {name: "Kumar", age: 24, salary: 20000}
];
for(employee of employees){
    if(employee.name=="Arun"){
        console.log("Name:",employee.name,"; "+"Salary:",employee.salary)
        break;
    }
}*/

//19.Count employees
//Count how many employees have a salary greater than 20000.
/*let employees = [
    {name: "Ravi", age: 25, salary: 25000},
    {name: "Arun", age: 28, salary: 35000},
    {name: "Kumar", age: 24, salary: 20000}
];
let count=0;
for(employee of employees){
    if(employee.salary>20000){
        count++;
    }
}
console.log("Salary greater than 20000:",count)*/

//20.Find the highest-paid employee
//Using the employee array, find the employee who receives the highest salary.
/*let employees = [
    {name: "Ravi", age: 25, salary: 25000},
    {name: "Arun", age: 28, salary: 35000},
    {name: "Kumar", age: 24, salary: 20000}
];
let Hsalary=0;
let Hname=""
for(employee of employees){
    if(employee.salary>Hsalary){
        Hsalary=employee.salary
    }
}
for(employee of employees){
    if(employee.salary==Hsalary){
        Hname=employee.name
    }
}

console.log(Hname+"; "+Hsalary)*/

//21.Student Details: Create a student object with name, age, and marks. Add a new property called grade and print the updated object.
/*let details=[
    {name: "Ravi", age: 17, marks:80},
    {name: "Arun", age: 16, marks:95},
    {name: "Kumar", age: 15, marks:90},
];
details[0].grade="C"
details[1].grade="A"
details[2].grade="B"
console.log(details)*/

//22.Create a mobile object with brand, model, and price. Change the model and increase the price by 10%.
/*let mobile=[
    {brand:"Apple", model:12, price:1000},
    {brand:"Samsung", model:"Ultra", price:1500}
];
mobile[0].model=13
mobile[1].price=mobile[1].price+(mobile[1].price*10/100)
console.log(mobile)*/

//23.Create a user object. Check whether the email property exists. If it exists, print the email; otherwise, print "Email not available".
/*let users = [
    {name: "Ravi", age: 20, email: "ravi@gmail.com"},
    {name: "Arun", age: 22},
    {name: "Kumar", age: 25, email: "kumar@gmail.com"}
];
for(user of users){
    if("email" in user){
        console.log('email is exist')
    }else{
        console.log("email not available")
    }
}*/

//24.Create an object containing five different book details. Find the total number of properties without manually counting them.
/*let books=[
    {title: "Wings of Fire", author: "APJ Abdul Kalam", price: 250, pages: 180},
    {title: "The Alchemist", author: "Paulo Coelho", price: 300, pages: 200},
    {title: "Atomic Habits", author: "James Clear", price: 450, pages: 320},
    {title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 350, pages: 250},
    {title: "Ikigai", author: "Hector Garcia", price: 280, pages: 190}
];
let count=0;
for(book in books){
    count+=Object.keys(books).length;
}
console.log("Total number of properties:", count)*/

//25.Create two objects containing name and age. Check whether both objects have the same name and age.
/*let users = [
    {name: "Ravi", age: 20},
    {name: "Arun", age: 20}
];
if(users[0].name==users[1].name){
    console.log("Name is same")
}else{
    console.log("Name is not same")
}
if(users[0].age==users[1].age){
    console.log("Age is same")
}else{
    console.log("Age is not same")
}*/

//26.Create an object with customer name, phone number, and a nested address object containing city, state, and pincode. Print the city.
/*let customers = [
    {
        name: "Ravi",
        phone: "9876543210",
        address: {
            city: "Chennai",
            state: "Tamil Nadu",
            pincode: 600001
        }
    },
    {
        name: "Arun",
        phone: "9876543211",
        address: {
            city: "Coimbatore",
            state: "Tamil Nadu",
            pincode: 641001
        }
    },
    {
        name: "Kumar",
        phone: "9876543212",
        address: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: 560001
        }
    }
];

for(cust of customers){
    console.log(cust.address.city)
}*/

//27.Create a company object containing company name and a nested manager object. Print the manager's name and department.
/*let companies = [
    {
        companyName: "TCS",
        manager: {
            name: "Ravi",
            department: "IT"
        }
    },
    {
        companyName: "Infosys",
        manager: {
            name: "Arun",
            department: "HR"
        }
    },
    {
        companyName: "Wipro",
        manager: {
            name: "Kumar",
            department: "Finance"
        }
    }
];

for(com of companies){
    console.log("Name:"+com.manager.name+"; "+"Department:"+com.manager.department)
}*/

//28.Create a cart object containing a nested product object with name, price, and quantity. Calculate the total price.
/*let carts = [
    {
        customer: "Ravi",
        product: {
            name: "Laptop",
            price: 50000,
            quantity: 2
        }
    },
    {
        customer: "Arun",
        product: {
            name: "Mobile",
            price: 20000,
            quantity: 3
        }
    },
    {
        customer: "Kumar",
        product: {
            name: "Headphones",
            price: 1500,
            quantity: 4
        }
    }
];
let Tprice=0;
for(cart of carts){
    let P1=cart.product.price*cart.product.quantity
    Tprice+=P1;
}
console.log(Tprice)*/


//29.Create a person object with a nested address. Change only the city without modifying the other address details
/*let customers = [
    {
        name: "Ravi",
        phone: "9876543210",
        address: {
            city: "Chennai",
            state: "Tamil Nadu",
            pincode: 600001
        }
    },
    {
        name: "Arun",
        phone: "9876543211",
        address: {
            city: "Coimbatore",
            state: "Tamil Nadu",
            pincode: 641001
        }
    },
    {
        name: "Kumar",
        phone: "9876543212",
        address: {
            city: "Bangalore",
            state: "Karnataka",
            pincode: 560001
        }
    }
];
for(cust of customers){
    if(cust.name=="Kumar"){
        cust.address.city="Chennai"
    }
}
console.log(customers[0])
console.log(customers[2])*/

//30.Create a school object containing two student objects. Print the marks of the second student.
/*let schools = [
    {
        schoolName: "ABC School",
        students: [
            {
                name: "Ravi",
                age: 17,
                marks: 85
            },
            {
                name: "Arun",
                age: 16,
                marks: 95
            }
        ]
    }
];
for(sch of schools){
    console.log(sch.students[1].marks)
}*/

//31.Use Object.keys() to print all property names from a laptop object.
/*let laptops = [
    {
        brand: "Dell",
        model: "Inspiron",
        price: 55000,
        ram: "8GB",
        storage: "512GB"
    },
    {
        brand: "HP",
        model: "Pavilion",
        price: 65000,
        ram: "16GB",
        storage: "1TB"
    },
    {
        brand: "Lenovo",
        model: "ThinkPad",
        price: 75000,
        ram: "16GB",
        storage: "512GB"
    }
];
for(let laptop of laptops){
    console.log(Object.keys(laptop))
    console.log(Object.values(laptop))
    console.log(Object.entries(laptop))
}*/

//32.Use Object.values() to print all values from a movie object.
/*let movies = [
    {
        name: "Leo",
        director: "Lokesh Kanagaraj",
        hero: "Vijay",
        year: 2023,
        rating: 8.5
    },
    {
        name: "Jailer",
        director: "Nelson",
        hero: "Rajinikanth",
        year: 2023,
        rating: 7.8
    },
    {
        name: "Vikram",
        director: "Lokesh Kanagaraj",
        hero: "Kamal Haasan",
        year: 2022,
        rating: 8.3
    }
];
for(movie of movies){
    console.log(Object.values(movie))
};*/

//33.Use Object.entries() to print each property and its value in this format: name : Ramesh
/*let movies = [
    {
        name: "Leo",
        director: "Lokesh Kanagaraj",
        hero: "Vijay",
        year: 2023,
        rating: 8.5
    },
    {
        name: "Jailer",
        director: "Nelson",
        hero: "Rajinikanth",
        year: 2023,
        rating: 7.8
    },
    {
        name: "Vikram",
        director: "Lokesh Kanagaraj",
        hero: "Kamal Haasan",
        year: 2022,
        rating: 8.3
    }
];
for(movie of movies){
    for(let [key, value] of Object.entries(movie)){
        console.log(key + ":" +value)
    }
console.log("----------------")
}*/

//34.Create two objects containing different details. Merge them into one new object using the spread operator (...).
/*let details = [
    {
        name: "Ravi",
        age: 20,
        city: "Chennai"
    },
    {
        course: "JavaScript",
        marks: 90,
        grade: "A"
    }
];
let com={
        ...details[0],
        ...details[1],
    }
console.log(com)
*/

const numbers=[10, 20, 30, 40]
delete numbers[1];

console.log(numbers);
console.log(numbers.length)
console.log(numbers[1])