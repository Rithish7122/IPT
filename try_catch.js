// let a=1;
// try{
//     console.log(b);
// }catch(error){
//     console.log("No variable is listed");
// };

const { error } = require("node:console");

//Variable does not exist
// try{
//     console.log(name);
// }catch(error){
//     console.log("Error Occured");
// };

//No error
// const name="Rithish"
// try{
//     console.log(namee);
// }catch(error){
//     console.log("Error Occured");
// };

//Show the actual error
// const name="Rithish"
// try{
//     console.log(namee);
// }catch(error){
//     console.log(error);
// };

//Write a program that tries to print a variable named userName without declaring it. 
//Use try...catch to display "Variable not found" if an error occurs.
// let userName;
// try{
//     console.log(userName);
// }catch(error){
//     console.log("Variable not found");
// };

//Write a program that divides two numbers. If the second number is 0, 
//throw an error with the message "Cannot divide by zero" and handle it using try...catch
// let a=5;
// let b=0;
// try{
//     console.log(a/b);
// }catch(error){
//     console.log("Cannot divide by zero");
// };

//Write a program that checks a person's age.
//If the age is less than 18, throw an error "You are not eligible to vote" and catch the error.
// let c=20;
// try{
//     if(c<=18){
//         throw new Error("You are not eligible to vote")
//     }
//     console.log(c);
// }catch(error){
//     console.log(error.message);
// };

//Write a program that accepts a number.
//If the number is negative, throw an error "Negative numbers are not allowed".
// let d=-5;
// try{
//     if(d<0){
//         throw new Error("Negative numbers are not allowed")
//     }
//     console.log(d);
// }catch(error){
//     console.log(error.message);
// };

//Create a variable with the value null.
//Try to access one of its properties and handle the error using try...catch.
// let name=null;
// try{
//     if(!(name===null)){
//         throw new Error("Null value cannot be executed");
//     }
//     console.log(name);
// }catch(error){
//     console.log(error.message);
// };
//============================================
// let person=null;
// try{
//     console.log(person.name);
// }catch(error){
//     console.log(error.message);
// };

//Create an array with three elements. 
//If the user tries to access an index greater than the array length, throw an error "Invalid array index".
// let fruits=["apple","banana","carrot"];
// let index=4
// try{
//     if(index>fruits.length){
//         throw new Error("Invalid array index");
//     }
//     console.log(fruits[index]);
// }catch(error){
//     console.log(error.message);
// };

//Write a program that checks a password. 
//If the password length is less than 8 characters, throw an error "Password is too short".
// const userpassword="123456789";
// let password="rithish";
// try{
//     if(password.length<8){
//         throw new Error("Password is too short");
//     }
//     console.log(password);
// }catch(error){
//     console.log(error.message);
// };

//Write a program that accepts student marks.
//If the marks are less than 0 or greater than 100, throw an error "Invalid marks".
// let marks=0;
// try{
//     if(marks<0 || marks>100){
//         throw new Error("Invalid marks");
//     };
//     console.log(marks);
// }catch(error){
//     console.log(error.message);
// };

//Create an object with name and age. 
//Try to access a property that doesn't exist and handle the situation using try...catch.
// let details={
//     name:"Rithish",
//     age:27
// }
// try{
//     if(details.age==undefined){
//         throw new Error("Property does not exist");
//     };
//     console.log(details);
// }catch(error){
//     console.log(error.message);
// };

//Create a calculator for +, -, *, and /. 
//If the user tries to divide by zero, throw an error and handle it with try...catch.
let a=5;
let b=0;
try{
    if(a+b==0){
        throw new Error("Unable to calc");
    }else if(a-b==0){
        throw new Error("Unable to calc");
    }else if(a*b==0){
        throw new Error("Unable to calc");
    }else if(a/b==0){
        throw new Error("Unable to calc");
    }
    console.log(a+b);
    console.log(a-b);
    console.log(a*b);
    console.log(a/b);
}catch(error){
    console.log(error.message);
};