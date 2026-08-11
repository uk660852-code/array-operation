// // // ==========================================
// // // JavaScript Assignment #01
// // // ==========================================

// // // ===============================
// // // Part 1: BODMAS
// // // ===============================

// // let result1=((25*(4+6))-((100/5)+(18-8)*2));
// // console.log("BODMAS Question 1:",result1);

// // let result2=((50+30)/(5+3))*(12-4);
// // console.log("BADMAS Question 2:",result2);

// // let result3=(((80-20)/3)+((15*2)-(8+4))*2)
// // console.log("BADMAS Question 3:",result3);

// // // ===============================
// // // Part 2: String Concatenation
// // // ===============================

// // // Question 1: Full Name
// // let firstName = prompt("Enter your First Name:");
// // let lastName = prompt("Enter your Last Name:");
// // let fullName = firstName + " " + lastName;

// // alert("Full Name: " + fullName);
// // console.log("Full Name: " + fullName);



 
// // // Question 2: Name and City
// // let name = prompt("Enter your Name:");
// // let city = prompt("Enter your City:");

// // alert(name + " lives in " + city + ".");
// // console.log(name + " lives in " + city + ".");



// // // Question 3: Name and Age
// // let personName = prompt("Enter your Name:");
// // let age = prompt("Enter your Age:");

// // alert("My name is " + personName + " and I am " + age + " years old.");
// // console.log("My name is " + personName + " and I am " + age + " years old.");

// // // ===============================
// // // Part 3: Sum Using Prompt
// // // ===============================

// // // Question 1: Sum of Two Numbers
// // let num1 = Number(prompt("Enter First Number:"));
// // let num2 = Number(prompt("Enter Second Number:"));

// // let sum = num1 + num2;

// // alert("Sum = " + sum);
// // console.log("Sum = " + sum);

// // // Question 2: Sum of Three Numbers
// // let num3 = Number(prompt("Enter Third Number:"));

// // let total = num1 + num2 + num3;

// // alert("Total = " + total);
// // console.log("Total = " + total);

// // // Question 3: Marks of English, Math, and Science
// // let english = Number(prompt("Enter English Marks:"));
// // let math = Number(prompt("Enter Math Marks:"));
// // let science = Number(prompt("Enter Science Marks:"));

// // let totalMarks = english + math + science;
// // let average = totalMarks / 3;

// // alert("Total Marks = " + totalMarks);
// // alert("Average Marks = " + average);

// // console.log("Total Marks = " + totalMarks);
// // console.log("Average Marks = " + average);


// // let english =Number(prompt("Enter English Marks:"))
// // let math=Number(Number(prompt

// // ))




// let age=+prompt("Enter your age")
// if(age>=18) {
//     console.log("your are eligible for driven")
// }
// else

// {
//     console.log("you are not elgible for driving")
// }


// let age=+prompt("Enter your age")

// if(age>0&& age<=10)
//     alert("your leogible is 20")

//   else if (age>=11&&age<=18){
//         console.log()
//    } esle if(age>=19&&age<=50)

// else{
//     alert("ticket: free/odd")


let fruits = ["Apple","Banana","Mango"];

// 1 . Add "Grapes" at the end
fruits.push("Grapes");
console.log(fruits);

// 2. Remove the last item
fruits.pop();
console.log(fruits);

// 3. Remove the first item
fruits.shift();
console.log(fruits);

// 4. Add "Strawberry" at the beginning
fruits.unshift("strawberry");
console.log(fruits);

// 5. Remove "Banana" using splice
let bananaIndex = fruits.indexOf("Banana");
fruits.splice(bananaIndex,1);
console.log(fruits);

// 6. Create a new array containing "Banana" and "Mango" using slice()
let newFruits = ["Apple","Banana","Mango","Grapes"];
let selectedFruits = newFruits.slice(1,2);

console.log(selectedFruits);

