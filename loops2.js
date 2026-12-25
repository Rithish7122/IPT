//Print numbers from 1 to 10.
let n=1;
while(n<=10){
    console.log(n);
    n++;
};

//2.Print numbers from 10 to 1
let w=10;
while(w>=1){
    console.log(w);
    w--;
};

//3.Print your name 5 times
let i=1;
while(i<=5){
    console.log("Rithish");
    i++
}

//4.Print all even numbers from 2 to 20
let r=2;
while(r<=20){
    console.log(r);
    r+=2;
};

// 5.Print all odd numbers from 1 to 19
let t=1;
while(t<=19){
    console.log(t);
    t+=2;
};

// 6.Print the first 5 multiples of 3
let y=3;
while(y<=15){
    console.log(y);
    y+=3;
};

// 7.Find the sum of numbers from 1 to 10
let i=1;
let sum=0;
while(i<=10){
    sum=sum+i;
    i++;    
};
console.log(sum);

// 8.Print the multiplication table of 5
let y=5;
let i=1;
while(i<=10){
    console.log(y+"X"+i+"=" +(y*i));
    i+=1;
};

// 9.Count how many numbers are between 1 and 100
let i=1;
let count=0;
while(i<=100){
    count++;
    i++
};
console.log(count);

// 10.Print numbers from 1 to 20.
let u=1;
while(u<=20){
    if(u%2==0){
        console.log(u+" Even");
    }else{
        console.log(u+" Odd");
    };
    u++;
};

// Do_While loops
// 1.Print numbers from 1 to 10.
let a=1;
do{
    console.log(a);
    a++;
}while(a<=10);

// 2.Print numbers from 10 to 1.
let b=10;
do{
    console.log(b);
    b--;
}while(b>=1);

// 3.Print all even numbers from 2 to 20.
let c=2;
do{
    console.log(c);
    c+=2;
}while(c<=20);

// 4.Print all odd numbers from 1 to 19.
let d=1;
do{
    console.log(d);
    d+=2;
}while(d<=19);

// 5.Print your name 5 times.
let e=1;
do{
    console.log("Rithish");
    console.log(e);
    e++;
}while(e<=5);

// 6.Print the first 10 multiples of 5
let f=5;
let i=1;
do{
    console.log(f*i);
    i++;
}while(i<=5);

// 7.Find the sum of numbers from 1 to 10.
let sum=0;
let i=1;
do{
    sum=sum+i;
    i++;
}while(i<=10);
console.log(sum);

// 8.Count how many numbers are between 1 and 20.
let count=0;
let i=1;
do{
    count++;
    i++;
}while(i<=20);
console.log(count);

// 9.Print the multiplication table of 4.
let g=4;
let x=1;
do{
    console.log(g+"X"+x+"="+g*x);
    x++;
}while(x<=10);

// 10.Print numbers from 1 to 10, and after each number print "Done"
let z=1;
do{
    console.log(z);
    console.log("Done");
    z++;
}while(z<=10);

//Do while with if statement






//for in loop
const person={name:"Rithihs",
    age:27,
    city:"CBE"
};
for (let key in person){
    console.log(key, person[key]);
};
