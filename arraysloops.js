//1.Create an array containing 5 fruits and print each fruit using a for loop.
let furits= ["apple","banana","orange","guava","watermelon"]
for(i=0;i<=4;i++){
	// console.log(furits[i]);
}

//2.Create an array containing 5 car brands and print each car brand using a for loop.
let brand=["Mercedes","BMW","Honda","Nissan","MINI"]
for(j=0;j<=4;j++){
	// console.log(brand[j])
}

//3.Create an array containing 5 programming languages and print each language using a for loop.
let languages=["C","C++","Java","Javascript","Typescript"]
for(q=0;q<=4;q++){
	// console.log(languages[q])
}

//4.Create an array containing 5 numbers and print each number using a for loop
let num=["1","2","3","4","5"]
for(w=0;w<=4;w++){
	// console.log(num[w])
}

//5.Create an array containing 5 cities in India and print each city using a for loop.
let city=["Coimbatore","Chennai","Salem","Erode","Tiruppur"]
for(e=0;e<=4;e++){
	// console.log(city[e])
}

//6.Create an array containing 5 mobile brands and print each brand using a for loop.
let phonebrand=["Apple","Samsung","Redmi","Nokia","Moto"]
for(r=0;r<=4;r++){
	// console.log(phonebrand[r])
}

//7.Create an array containing 5 colors and print each color using a for loop.
let color=["Red","Blue","Black","White","Yellow"]
for(t=0;t<=4;t++){
	// console.log(color[t]);
}

//8.Create an array containing 5 employee names and print each name using a for loop.
let name=["Rithish","Sujith","Raghul","Ravi","Chitra"]
for(y=0;y<=4;y++){
	// console.log(name[y]);
}

//9.Create an array containing 5 browser names and print only the browser "Chrome" using a for loop.
let Browser = ["brave","firefox","Chrome","webkit","opera"]
for(u=0;u<Browser.length;u++){
	if(Browser[u]=="Chrome"){
		// console.log(browser[u]);
	}
}

//10.Create an array containing 5 browser names and check whether "Firefox" exists using a for loop.
let browser = ["brave","firefox","Chrome","webkit","opera"]
for(i=0;i<browser.length;i++){
	if(browser[i]=="firefox"){
		// console.log("firefox exist in array")
	}
}

//11.Create an array containing 5 browser names and print the browsers one by one with their index number.
let browsers=["brave","firefox","Chrome","webkit","opera"];
// for(i=0;i<browsers.length;i++){
// 	console.log(i+"-"+browsers[i]);
// };

//12.Create an array containing 5 browser names and print only the browsers whose name has more than 5 characters.
// for(i=0;i<browsers.length;i++){
// 	if(browsers[i].length>5){
// 		console.log(browsers[i]);
// 	}
// }

//13.Create an array containing 5 browser names and count how many browsers are present using a for loop.
// let count=0;
// for(i=0;i<browsers.length;i++){
// 	count++;
// }
// console.log("Number of browser:",count);

//14.Create an array containing 5 numbers and count how many numbers are greater than 50.
// let number=[25,78,42,91,63];
// for(i=0;i<number.length;i++){
// 	if(number[i]>50){
// 		console.log(number[i])
// 	}
// }

//15.Create an array containing 5 numbers and print the smallest number using a for loop.
// let numbers=[85,78,42,91,3];
// let smallest = numbers[0];
// for(i=1;i<numbers.length;i++){
// 	if(numbers[i]<smallest){
// 		smallest=numbers[i];
// 	}
// }
// console.log(smallest);

//16.Print only numbers greater than 25 using a for loop and if.
// let numbers = [10, 20, 30, 40, 50];
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]>25){
// 		console.log(numbers[i])
// 	}
// }

//17.Print only numbers less than 20.
// let numbers = [5, 12, 18, 25, 30];
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]<20){
// 		console.log(numbers[i])
// 	}
// }

//18.Print only the even numbers.
// let numbers = [10, 15, 20, 25, 30];
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%2==0){
// 		console.log(numbers[i])
// 	}
// }

//19.Print only the odd numbers.
// let numbers = [11, 12, 13, 14, 15];
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%2!==0){
// 		console.log(numbers[i])
// 	}
// }

//20.Print only numbers greater than 40.
let numberss = [10, 50, 25, 80, 35];
for(i=0;i<numberss.length;i++){
	if(numberss[i]>40){
		// console.log(numberss[i])
	}
}

//21.Check whether "Firefox" exists. If it exists, print:
let app = ["Chrome", "Firefox", "Edge", "Safari", "Opera"];
for(i=0;i<app.length;i++){
	if(app[i]=="Firefox"){
		// console.log(app[i]," Found");
	// }else{
		// console.log(app[i]," not equal to firefox")
	}
}

//22.Check whether "Chrome" exists. If it exists, print:
for(i=0;i<app.length;i++){
	if(app[i]=="Chrome"){
		// console.log(app[i],"Found")
	}
}

//23.Create an array of 5 browsers and print all browsers except Chrome
for(i=0;i<app.length;i++){
	if(app[i]!=="Chrome"){
		// console.log(app[i]);
	}
}

//24.Create an array of 5 browsers and print browsers whose names have more than 5 characters.
for(i=0;i<app.length;i++){
	if(app[i].length>5){
		// console.log(app[i])
	}
}

//25.Create an array of 5 browsers and count how many browsers are present.
let count=0
for(i=0;i<app.length;i++){
	count++;
}
// console.log("number of apps:",count)

//26.Print only the name "Arun".
let names = ["Ravi", "Kumar", "Arun", "Raj", "Vijay"];
for(i=0;i<names.length;i++){
	if(names[i]=="Arun"){
		// console.log(names[i])
	}
}

//27.Print only ages 18 or above.
// let ages = [15, 20, 17, 25, 30];
// for(i=0;i<ages.length;i++){
// 	if(ages[i]>18){
// 		console.log(ages[i])
// 	}
// }

//28.Print only marks greater than or equal to 50.
// let marks = [35, 80, 45, 90, 60];
// for(i=0;i<marks.length;i++){
// 	if(marks[i]>50){
// 		// console.log(marks[i])
// 	}
// }

//29.Using a for loop, find and print the largest number.
// let numbers = [25, 10, 45, 30, 60, 15];
// let largest=numbers[0]
// for(i=1;i<numbers.length;i++){
	// if(numbers[i]>largest){
// 		largest=numbers[i]
// 	}
// }
// console.log(largest)

//30.Find the smallest number using a loop and condition.
// let numbers = [25, 10, 45, 60, 15, 35];
// let smallest=numbers[0];
// for(i=1;i<numbers.length;i++){
// 	if(numbers[i]<smallest){
// 		smallest=numbers[i]
// 	}
// }
// console.log(smallest)

//31.Using a for loop and if/else, count the number of even and odd values.
// let numbers = [11, 20, 35, 42, 50, 63, 72];
// let counteven=0;
// let countodd=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%2==0){
// 		counteven++;
// 	}else{
// 		countodd++;
// 	}
// }
// console.log(counteven);
// console.log(countodd);

//32.Use a for loop and if/else to count how many numbers are positive and how many are negative.
// let numbers = [10, -5, 7, -2, 8, -9, 4, -1];
// let positive=0;
// let negative=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]>=0){
// 		positive++;
// 	}else{
// 		negative++;
// 	}
// };
// console.log("no.of positive:",positive);
// console.log("no.of negative:",negative);

//33.Count how many numbers are greater than 50 and how many are less than or equal to 50.
// let numbers = [20, 75, 42, 90, 15, 60, 35];
// let greater=0;
// let lesser=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]>50){
// 		greater++;
// 	}else{
// 		lesser++;
// 	}
// }
// console.log("no.of greater than 50:",greater);
// console.log("no.of less than 50:",lesser);

//34.Use a for loop and if/else to count vowels and consonants.
// let letters = ['a', 'b', 'e', 'f', 'i', 'k', 'o'];
// let vowels=0;
// let consonants=0;
// for(i=0;i<letters.length;i++){
// 	if(['a','e','i','o','u'].includes(letters[i])){
// 		vowels++;
// 	}else{
// 		consonants++;
// 	}
// }
// console.log("no.of vowels:",vowels);
// console.log("no.of consonants:",consonants);

//35.Count numbers divisible by 3 and not divisible by 3
// let numbers = [3, 7, 9, 12, 14, 18, 20];
// let divisible=0;
// let notdivisible=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%3==0){
// 		divisible++;
// 	}else{
// 		notdivisible++;
// 	}
// }
// console.log("no.of divisible by 3:",divisible);
// console.log("no.of not divisible by 3:",notdivisible);

//36.Count numbers greater than 10 and numbers less than or equal to 10
// let numbers = [5, 12, 8, 20, 15, 3, 10];
// let greater=0;
// let less10=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]>10){
// 		greater++;
// 	}else{
// 		less10++;
// 	}
// }
// console.log("greater than 10:",greater);
// console.log("less than, equal to 10:",less10);

//37.Count pass and fail
//Assume:
//marks >= 40 → Pass
//marks < 40 → Fail
//Count the number of students who passed and failed.
// let marks = [45, 78, 32, 90, 55, 28, 67];
// let pass=0;
// let fail=0;
// for(i=0;i<marks.length;i++){
// 	if(marks[i]>=40){
// 		pass++;
// 	}else{
// 		fail++;
// 	}
// }
// console.log("no.of pass:",pass);
// console.log("no.of fail:",fail);

//38.Count adults and minors
//Assume:
//age >= 18 → Adult
//age < 18 → Minor

// let ages = [12, 18, 25, 15, 30, 10, 21];
// let minors=0;
// let adults=0;
// for(i=0;i<ages.length;i++){
// 	if(ages[i]>=18){
// 		adults++;
// 	}else{
// 		minors++;
// 	}
// }
// console.log("no.of adults:",adults);
// console.log("no.of minors:",minors);

//39.Count numbers divisible by 5 and not divisible by 5
// let numbers = [10, 12, 15, 22, 25, 31, 40];
// let divisible=0;
// let notdivisible=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%5==0){
// 		divisible++;
// 	}else{
// 		notdivisible++;
// 	}
// }
// console.log("no.of divisible by 5:",divisible);
// console.log("no.of not divisible by 5:",notdivisible);

//40.Count uppercase and lowercase letters
// let letters = ['A', 'b', 'C', 'd', 'E', 'f'];
// let caps=0;
// let nocaps=0;
// for(i=0;i<letters.length;i++){
// 	if(letters[i]==letters[i].toLowerCase()){
// 		caps++;
// 	}else{
// 		nocaps++;
// 	}
// }
// console.log('no.of uppercase:',caps);
// console.log('no.of lowercase:',nocaps);

//41.Count expensive and cheap products
//Assume: Price >= 500 → Expensive ;Price < 500 → Cheap
let prices = [100, 450, 200, 800, 50, 1200, 300];
let exp=0;
let cheap=0;
for(i=0;i<prices.length;i++){
	if(prices[i]>=500){
		exp++;
	}else{
		cheap++;
	}
}
console.log("no.of Expensive:",exp);
console.log("no.of cheap:",cheap);

//42.Count multiples of 2 and multiples of 3
// let numbers = [2, 3, 6, 8, 9, 12, 15, 20];
// let multi2=0;
// let multi3=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]%2==0){
// 		multi2++;
// 	}if(numbers[i]%3==0){
// 		multi3++;
// 	}
// }
// console.log('no.of multiples of 2:',multi2);
// console.log('no.of multiples of 3:',multi3);

//43.Count zero, positive, and negative numbers
// let numbers = [0, -5, 10, 0, -2, 8, -9, 0];
// let positive=0;
// let negative=0;
// let zero=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]>0){
// 		positive++;
// 	}else if(numbers[i]<0){
// 		negative++;
// 	}else{
// 		zero++;
// 	}
// }
// console.log("count of positive:",positive);
// console.log("count of negative:",negative);
// console.log("count of zero:",zero);

//44.Count pass, fail, and distinction
let marks = [35, 45, 72, 88, 29, 91, 65];
//Rules: < 40 → Fail ;40–74 → Pass ;75+ → Distinction
let pass=0;
let fail=0;
let Distinction=0;
for(i=0;i<marks.length;i++){
	if(marks[i]<40){
		fail++;
	}else if(marks[i]>=40 && marks[i]<=74){
		pass++;
	}else if(marks[i]>=75){
		Distinction++;
	}
}
console.log("count of pass:",pass);
console.log("count of fail:",fail);
console.log("count of Distinction:",Distinction);

//45.Count numbers into three categories
// let numbers = [5, 15, 25, 35, 45, 55, 65];
//Count: Less than 20; 20 to 50; Greater than 50
// let less20=0;
// let v20to50=0;
// let greater50=0;
// for(i=0;i<numbers.length;i++){
// 	if(numbers[i]<20){
// 		less20++;
// 	}else if(numbers[i]>=20 && numbers[i]<=50){
// 		v20to50++;
// 	}else if(numbers[i]>=50){
// 		greater50++;
// 	}
// }
// console.log("count of less than 20:",less20);
// console.log("count of 20 to 50:",v20to50);
// console.log("count of greater than 50:",greater50);

//46.Count even/odd and also calculate their totals
let numbers = [11, 20, 35, 42, 50, 63, 72];
//Find: Number of even values; Number of odd values; Sum of even values; Sum of odd values
let evenvalues=0;
let oddvalues=0;
let sumeven=0;
let sumodd=0;
for(i=0;i<numbers.length;i++){
	if(numbers[i]%2==0){
		evenvalues++;
		sumeven=sumeven + numbers[i]
	}else{
		oddvalues++;
		sumodd=sumodd + numbers[i]
	}
}
console.log("no.of even:",evenvalues);
console.log("no.of odd:",oddvalues);
console.log("sum of even:",sumeven);
console.log("sum of odd:",sumodd);
