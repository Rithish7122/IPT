//It is used to store a set of multiple values inside []
//non primitive data type (one variable store multiple values)
//mutable
//Syntax
//keyword arrayname: [Value1,value2,value3];
let arr=[1,2,3,4,5,6,"rithish"];
console.log(arr);
console.log(typeof arr);
//find length of the array
console.log(arr.length);
//push()
arr.push(7);
console.log(arr);
//pop()
arr.pop();
console.log(arr);
//unshift()
arr.unshift(0);
console.log(arr);
//shift()
arr.shift();
console.log(arr);
//Includes()
console.log(arr.includes(5));
console.log(arr.includes(8));
// IndexOf()
console.log(arr.indexOf("rithish"));
//Slice
arr1=arr.slice(0,5);
console.log(arr);
console.log(arr1);
//concate
console.log(arr.concat(arr1));
//join
console.log(arr.join(","));
console.log(arr1.join(" "));
//Reserve
console.log(arr.reverse());
console.log(arr1.reverse());
//sort
let fruits = ["banana","apple","organe","guava"]
console.log(fruits.sort());
// let arr2=[5,69,9,9,1,6,7,3];
// console.log(arr2.sort((a,b)=>a-b));
// console.log(arr2.sort((a,b)=>b-a));
//Splice
let arr2=[5,69,9,9,1,6,7,3];
arr2.splice(2,5,2);
console.log(arr2);