//Create a function called checkNumbers().
/*function checkNumbers(){
let num=[10, 15, 20, 25, 30, 35]
let even=[]
let odd=[]

for(i=0;i< num.length;i++){
    if(num[i]%2==0){
        even.push(num[i]);
    }else{
        odd.push(num[i]);
    }
}
console.log("even numbers:",even)
console.log("odd numbers:",odd)
}

checkNumbers()*/

//Create a function called findBrowser()
/*function findBrowser(){
    let browser=["Chrome", "Firefox", "Edge", "Safari"]
    for(i=0;i<browser.length;i++){
        if(browser[i]=="Firefox"){
            console.log("Firefox is listed in the array")
            break;
        }
    }
}
findBrowser()*/

//Create a function called largestNumber().
/*function largestNumber(){
    let num=[45, 89, 12, 67, 100, 34];
    let Lnum=num[0];

    for(i=0;i<num.length;i++){
        if(num[i]>Lnum){
            Lnum=num[i];
        }
    }
    console.log("Largest number is",Lnum)
}
largestNumber()*/

//Create a function called reverseString()
/*function reverseString(){
    let word="PLAYWRIGHT"
    let rword=""

    for(let i=word.length-1;i>=0;i--){
        rword=rword+word[i];
    }
    console.log(rword)
}
reverseString()*/

//Create a function called countDuplicates()
/*function countDuplicates(){
    let value=[10, 20, 10, 30, 20, 40, 10];

    for(i=0;i<value.length;i++){

    }
}*/

//Create a function called calculateSalary()

/*employees=[{name:"John",basicSalary:30000,bonus:5000},
    {name:"David",basicSalary:40000,bonus:7000},
    {name:"Priya",basicSalary:35000,bonus:6000},
    {name:"Arun",basicSalary:25000,bonus:3000}
]
function calculateSalary(employees){
    for(i=0;i<employees.length;i++){
        if(employees[i].name==="priya"){
            return{

                name:employees[i].name,
                basicSalary:employees[i].basicSalary,
                bonus:employees[i].bonus,
                TotalSalary:employees[i].basicSalary+employees[i].bonus
            }
        }
    }
    return "Employee not found"
}
let result=calculateSalary(employees)
console.log(result)*/

//Find employees using loops //Print employees whose salary is greater than 30000.
/*let employees = [
    {name: "Arun", salary: 25000},
    {name: "Kumar", salary: 35000},
    {name: "Ravi", salary: 18000},
    {name: "Suresh", salary: 40000}
];

function HighSalary(employees){
    let result=[];
    for(i=0;i<employees.length;i++){
        if(employees[i].salary>30000){
            result.push({
                Name:employees[i].name,
                Salary:employees[i].salary
            });
        }
    }
    return result;
}
let output=HighSalary(employees)
console.log(output)*/

//Create a calculator using functions
//addition()//subtraction()
//multiplication()//division()
let a=20;
let b=10;

function addition(a,b){
    return a+b;
}
function subtraction(a,b){
    return a-b;
}
function multiplication(a,b){
    return a*b;
}
function division(a,b){
    return a/b;
}
console.log("Addition:",addition(a,b))
console.log("Subtraction:",subtraction(a,b))
console.log("Multiplication:",multiplication(a,b))
console.log("Division:",division(a,b))
