//1.Create a Promise that resolves with the message "Welcome to JavaScript Promises!".
// let newpromise = new Promise((resolve, reject)=>{
//     resolve("Welcome to Javascript promises!");
// });

// newpromise.then((result)=>{
//     console.log(result);
// });

// console.log(newpromise);

//2.Create a Promise that rejects with the message "Something went wrong!".
// let mypromise = new Promise((resolve, reject)=>{
//     reject("Something went wrong!");
// });
// mypromise.catch((result1)=>{
//     console.log(result1);
// });

//3.Create a Promise that waits for 3 seconds and then resolves with "Loading complete!".
// let loading=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("Loading complete!");
//     },3000);
// });
// loading.then((result2)=>{
//     console.log(result2);
// });

//4.Create a function that accepts an age. 
//If the age is 18 or above, resolve with "Eligible to vote". Otherwise, reject with "Not eligible to vote".
//Pass 20 as the age.
function checkage(age){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(age>=18){
            resolve("Eligible to vote");
        }else{
            reject("Not eligible to vote");
        };
        },3000);
    });
};
checkage(17).then((message)=>{
    console.log(message);
})
.catch((message)=>{
    console.log(message);
});


//5.Create a Promise that checks whether 8 is even or odd. Resolve if even, reject if odd.
function checknum(number){
    return new Promise((resolve,reject)=>{
        if(number%2==0){
            resolve("Number is even");
        }else{
            reject("Number is odd");
        };
    });
};

checknum(8).then((message)=>{
    console.log(message);
})
.catch((message)=>{
    console.log(message);
});