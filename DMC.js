// //1.Write a program to check whether a number is positive.
// function positive_number(num){
//     if (num > 0){
//         console.log(num + " is a positive number.")
//     }else{
//         console.log(num + " is a negative number.")
//     }
// };

// positive_number(5);
// ///////////////////////////////////////////////////////////
// //2.Write a program to check whether a person is eligible to vote.
// function vote(age){
//     if(age>=18){
//         console.log("Eligible to Vote.")
//     }else{
//         console.log("Not eligible to vote.")
//     }
// };
// console.log(vote(25));
// /////////////////////////////////////////////////////////////
// //3.Write a program to check whether a number is even or odd.
// function even_or_odd(int){
//     if(int%2==0){
//         console.log("The given number is even.")
//     }else{
//         console.log("The given number is odd.")
//     }
// };
// even_or_odd(3);
// ///////////////////////////////////////////////////////////////
// //4.Write a program to find the greater of two numbers.
// function greater2num(){
//     let a=10;
//     let b=20;
//     if(a>b){
//         console.log(a +" is greater than "+b+ ".");
//     }else{
//         console.log(b +" is greater than "+a+ ".");
//     };
// };
// greater2num();
// //5.Write a program to check whether a number is positive, negative, or zero.
// function value(val){
//     if(val>0){
//         console.log(val + " is a positive number.")
//     }else if(val<0){
//         console.log(val + " is a negative number.")
//     }else{
//         console.log(val + " is zero.")
//     }
// };
// value(10);
// /////////////////////////////////////////////////////////////////
// //6.Write a program to display a student's grade based on marks.
// function grade(marks){
//     if(marks>=91){
//         console.log("Grade A")
//     }else if(marks<=90 && marks>=85){
//         console.log("Grade B")
//     }else if(marks<=84 && marks>=45){
//         console.log("Grade C")
//     }else if(marks<=44 && marks>=36){
//         console.log("Grade D")
//     }else{
//         console.log("Failed")
//     }
// };
// grade(34);
// ////////////////////////////////////////////////////////
// //7.Write a program to display the season based on the month number.
// function seasons(month){
//     if(month<=2 || month==12){
//         console.log("It is a Winter season.")
//     }else if(month>=3 && month<=5){
//         console.log("It is a Summer season.")
//     }else if(month>=6 && month<=9){
//         console.log("It is a rainy season.")
//     }else if(month==10 || month==11){
//         console.log("It is a Autumn")
//     }else{
//         console.log("There is no months number greater than 12.")
//     }
// };
// seasons(13);
// ////////////////////////////////////////////
// //8.Write a program to display the day name based on the day number using switch.
// function day_name(day_number){
//     switch(day_number){
//         case 1:
//             console.log("Monday");
//         break;
//         case 2:
//             console.log("Tuesday");
//         break;
//         case 3:
//             console.log("Wednesday");
//         break;
//         case 4:
//             console.log("Thursday");
//         break;
//         case 5:
//             console.log("Friday");
//         break;
//         case 6:
//             console.log("Saturday");
//         break;
//         case 7:
//             console.log("Sunday");
//         break;
//         default:
//             console.log("Invalid Day");
//         break;
//     }
// };
// day_name(5);
// ///////////////////////////////////////////////////////
// //9.Write a program to perform a basic calculator operation (+, -, *, /) using switch.
// function calculator(operator){
//     let a=9;
//     let b=5;
//     switch(operator){
//         case "+":
//             console.log(a+b);
//         break;
//         case "-":
//             console.log(a-b);
//         break;
//         case "*":
//             console.log(a*b);
//         break;
//         case "/":
//             console.log(a/b);
//         break;
//         default:
//             console.log("Invalid operator.");
//         break;
//     }
// };
// calculator("+");
// calculator("-");
// calculator("*");
// calculator("/");
// calculator("**");
// ////////////////////////////////////////////////////////////////////
// //10.Write a program to check whether a person is eligible to vote using the ternary operator.
// function vote(age){
//     return age>=18 ? "Eligible to vote." : "Not eligible to vote."
// };
// console.log(vote(15));
//////////////////////////////////////////////////////////////
//11.Write a program to find the greater of three numbers.
// let x=30;
// let y=20;
// let z=10;
// if(x>y && x>z){
//     console.log(x+" is greater than "+y,z);
// }else if(y>x && y>z){
//     console.log(y+" is greater than "+x,z);
// }else{
//     console.log(z+" is greater than "+x,y);
// };
///////////////////////////////////////////////////////
//12.Write a program to check whether a number is divisible by 5.
// let l=21;
// if(l%5==0){
//     console.log(l + " is divisible of 5");
// }else{
//     console.log(l+ " is not a divisible of 5");
// };
////////////////////////////////////////////////////////
//13.Write a program to check whether a number is divisible by both 3 and 5.
// let f=21;
// if(f%3===0 && f%5===0){
//     console.log(f+ " is divisible by 3 & 5.");
// }else{
//     console.log(f + " is not divisible by 3 & 5.");
// };
////////////////////////////////////////////////////////////
//14.Write a program to check whether a number is a multiple of 10.
// let g=35;
// if(g%10===0){
//     console.log(g + " is a multiple of 10.");
// }else{
//     console.log(g + " is not a multiple of 10.");
// };
//////////////////////////////////////////////////////////////
//15.Write a program to classify a person by age:
// // 0–12 → Child
// // 13–19 → Teenager
// // 20–59 → Adult
// 60+ → Senior Citizen
// function personbyage(age){
//     if(age>=0 && age<=12){
//         console.log(age+ " is a age of Child.");
//     }else if(age>=13 && age<=19){
//         console.log(age+ " is a age of Teenager.");
//     }else if(age>=20 && age<=59){
//         console.log(age+ " is a age of Adult.");
//     }else{
//         console.log(age+ " is a age of Senior Citizen.");
//     };
// };
// personbyage(60);
////////////////////////////////////////////////////////////////////
//16.Write a program to determine whether a year is a leap year.
//17.Write a program to display the number of days in a month.
//Level 5 – Ternary Operator (? :)
// 18.Check whether a number is positive or negative.
// let a=-2;
// let results=a>=0 ? a+" is positive" : a+" is negative";
// console.log(results);
// // 19.Check whether a person is eligible to vote.
// let age=17;
// let vote=age>=18 ? "Eligible to vote." : "Not eligible to vote";
// console.log(vote);
// // 20.Find the greater of two numbers.
// let b=10;
// let c=20;
// let value=b>c && c>b ? "b is greater" : "c is greater";
// console.log(value);
// // 21.Check whether a number is even or odd.
// let d=4;
// let val=d%2===0 ? "Number is even." : "Number is negative."
// console.log(val);
// // 22.Check whether two numbers are equal.
// let e=5;
// let f=5;
// let num=e==f ? "Number is equal." : "Number is not equal."
// console.log(num);
// // 23.Check whether a character is a vowel or a consonant.
// let letter="a";
// let alpha=["a","e","i","o","u","A","E","I","O","U"].includes(letter) ? "Letter is Vowel." : "Letter is Consonant";
// console.log(alpha);
// // 24.Check whether a character is uppercase or lowercase.
// let g="l";
// let al=(g.toUpperCase())==g ? "Given character is uppercase." : "Given character is lowercase.";
// console.log(al);
// // 25.Check whether a person is eligible for a driving license (age ≥ 18).
// let person=15;
// let license=person>=18 ? "Eligible for driving license." : "Not eligible for driving license."
// console.log(license);
// // 26.Check whether a number lies between 1 and 100.
// let numm=150;
// let result=numm>=0 && numm<=100 ? "Num lies between 1 and 100." : "Num not lies between 1 and 100.";
// console.log(result);
// // 27.Check whether a number is a three-digit number.
// let valuee=1000;
// let res=valuee>99 && valuee<999 ? "The value is three digit number" : "The value is not three digit number";
// console.log(res);
///////////////////////////////////////////////////////////////
//Switch concept
//1.Display the day name
// let day=7;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break
//     case 2:
//         console.log("Tuesday");
//         break
//     case 3:
//         console.log("Wednesday");
//         break
//     case 4:
//         console.log("Thursday");
//         break
//     case 5:
//         console.log("Friday");
//         break
//     case 6:
//         console.group("Saturday");
//         break
//     case 7:
//         console.log("Sunday");
//         break
//     default:
//         console.log("Invalid Day");
//         break
// };
/////////////////////////////////////////////////
//2.Display the month name
// let months=5;
// switch(months){
//     case 1:
//         console.log("January");
//         break
//     case 2:
//         console.log("Feburary");
//         break
//     case 3:
//         console.log("March");
//         break
//     case 4:
//         console.log("April");
//         break
//     case 5:
//         console.log("May");
//         break
//     case 6:
//         console.log("June");
//         break
//     case 7:
//         console.log("July");
//         break
//     case 8:
//         console.log("August");
//         break
//     case 9:
//         console.log("September");
//         break
//     case 10:
//         console.log("October");
//         break
//     case 11:
//         console.log("November");
//         break
//     case 12:
//         console.log("December");
//         break
//     default:
//         console.log("Invalid Month");
//         break
// };
//3.Print the weekday or weekend
// let day=6;
// switch(day){
//     case 1:
//         console.log("Weekday")
//         break
//     case 2:
//         console.log("Weekday")
//         break
//     case 3:
//         console.log("Weekday");
//         break
//     case 4:
//         console.log("Weekday");
//         break
//     case 5:
//         console.log("Weekday");
//         break
//     case 6:
//         console.log("Weekend");
//         break
//     case 7:
//         console.log("Weekend");
//         break
//     default:
//         console.log("Invalid day");
//         break    
// };
/////////////////////////////////////
//4.Print the Quarter of the Year
let month=4;
switch(month){
    case 1:
    case 2:
    case 3:
        console.log("1st Quarter");
        break
    case 4:
    case 5:
    case 6:
        console.log("2nd Quarter");
        break
    case 7:
    case 8:
    case 9:
        console.log("3rd Quarter");
        break
    case 10:
    case 11:
    case 12:
        console.log("4th Quarter");
        break
};
