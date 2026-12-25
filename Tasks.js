//1.Write a function to check whether a number is even or odd.
function even_or_odd(){
    let num=3;
    if(num%2==0){
        console.log("The given number is even.");
    }else{
        console.log("The given number is odd.");
    }
};
even_or_odd();
//////////////////////////////////
//2.Write a function to find the largest element in an array.
function largestnum(){
    let elements=[3,5,9,4,11,15];
    elements.sort((a,b)=>b-a);
    return elements1=elements.slice(0,1);
}
console.log(largestnum());
//////////////////////////////////
// //3.Write a function to reverse a string.
let fruits=["Apple","Banana","Kiwi","Strawberry"];
fruits.reverse();
console.log(fruits);
// /////////////////////////////////////////////
// //4.Convert a string to uppercase using a string method.
let colour="red,black,blue,green,white";
console.log(colour.toUpperCase());
// /////////////////////////////////////////////
// //5.Check whether a string contains a specific word using a string method.
let sentence="I use to code in VS application."
console.log(sentence.includes("code"));
// /////////////////////////////////////////////
// //6.Split a sentence into an array of words using a string method.
// // console.log(sentence.slice(0,10));
// //7.Add an element to an array using push().
let brand=["Honda","Suzuki","Nissan"];
brand.push("BMW");
console.log(brand);
// ////////////////////////////////////////////
// //8.Remove an element from an array using splice().
//           0     1         2
let bike=["Duke","Gixxer","Hunter"];
//           1      2        3
// bike.splice(1,2);
// console.log(bike);
//9.Replace an element in an array using splice().
bike.splice(0,2,"FZ");
console.log(bike);
//10.Write a function that removes duplicate elements from an array
function removedup(){
    let watch=["Fossil","Rolex","Casio","Rolex","Gshock"];
    watch.set();
    return watchbrand=watch;
}
console.log(removedup());

