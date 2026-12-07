// // // // // // // import function from './function.js;
// // // // // // // var result =add(5,6);
// // // // // // // console.log(result);


// // // // // // // const x=require('./function.js');
// // // // // // // x.logHello();
// // // // // // // x.Alladin();
// // // // // // // let x1= x.add(10,20);
// // // // // // // console.log(x1);



// // // // // // // import x from './function.js';
// // // // // // // x.logHello();
// // // // // // // x.Alladin();
// // // // // // // var result= x.add(10,20);
// // // // // // // console.log(result);

// // // // // // console.clear();
// // // // // // console.log('\n Game: Guess the Number : Number ko pehchano');
// // // // // // const secretNumber = Math.floor(Math.random() * 10) + 1;
// // // // // // console.log('\n Hint: The secret number is between 1 and 10');
// // // // // // console.log('\n')
// // // // // console.log();
// // // // // console.log("\n Game:Guess the number");
// // // // // const secretNumber=Math.floor(Math.random()*10)+1;
// // // // // console.log("\n Number is between 1 to 10");
// // // // // console.log("\n You have 3 chances to guess the number");
// // // // // let myNumber=0;
// // // // // let attempts=0;
// // // // // console.log("\n Enter your guess: ");
// // // // // console.log("\n You tried '${myNumber}' and it is wrong");

// // // // const newSection2 = document.createElement("section");
// // // // newSection2.id="b";
// // // // newSection2.textContent = " section 2";
// // // // newSection2.classList.add("box");
// // // // newSection2.classList.add("box1");
// // // // newSection2.classList.add("box", "bg1");
// // // // newSection2.style.color = "blue";
// // // // document.body.appendChild(newSection2);
// // // // newSection2.textContent += "😊";
// // // // document.body.prepend(newSection2);

// // // // const newSection3 = document.createElement("section");
// // // // newSection3.id="c";
// // // // newSection3.classList.add("box","bg1");

// // // console.clear();
// // // console.log("Sr.No. 1");
// // // const fs=require("fs/promises");
// // // fs.readFile("sample.txt","utf-8")
// // //     .then((response)=>{
// // //         console.log("Sr.No. 2");
// // //         console.log("Response received:");
// // //         console.log(response);
// // // })  
// // // .catch((error)=>{
// // //     console.log("Error reading the file: " + error.message);
// // // });
// // // console.log("Sr.No. 3");

// // console.clear();
// // const fs = require("fs/promises");
// // async function readFile() {
// //     try{
// //         console.log("begin");
// //         const response = await fs.readFile("sample.txt", "utf-8");
// //         console.log("Success!File content below :");
// //         console.log(response);
// //     } catch (error) {
// //         console.log("Error reading the file: " + error.message);
// //     }
// //     finally {
// //         console.log("end");
// //     }
// // }
// async function getUsers(){
//     try{
//     const response=await fetch("https://jsonplaceholder.typicode.com/users");
//     if(!response.ok){
//         throw new Error(`HTTP Error: ${response.status}`);
//     }
//     const users=await response.json();
//     console.log("Users received:");
//     console.log(users);
//     }catch(error){
//         console.log("Something went wrong: ");
//         console.log(error.message);
// }finally{
//     console.log("Fetch operation completed");
// }
// }
// getUsers();