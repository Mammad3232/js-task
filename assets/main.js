// for (let i = 10; i >= 1; i--) {
//     console.log(i);
// }

// Task2
// let sum=0;
// for (let i = 1; i <= 20; i++) {

//         if (i % 2 === 0) {
            
//             sum += i;
//         }
  
// }
//   console.log(sum);




// Task3    
// for (let i = 1; i <= 10; i++) {
//     console.log(i * i);
// }
    

// Task4
// let text = prompt("Mətn daxil edin:");

// for (let i = 0; i < text.length; i++) {
//     console.log(text[i]);
// }



// Task5
// for (let i = 1; i <= 100; i++) {
//     if(i%5==0 && i%7==0){
//         console.log(i);
//     }

// }



// Task6
// function countNumbersEndingWith9() {
//   let count = 0;

//   for (let i = 1; i <= 100; i++) {
//     if (i % 10 === 9) {
//       count++;
//     }
//   }

//   console.log(count);
// }

// countNumbersEndingWith9();


// Task7
// // function count(){
// //  for(let i=1; i<=100; i++){
// //     if(i%11==0){
// //         console.log(i);
// //     }

// //  }
// // }
// // count();
    // task8
    // function vurmaCədvəli() {

    //     for (let i = 1; i <= 10; i++) {
    //         for (let j = 1; j <= 10; j++) {
    //             console.log(`${i} x ${j} = ${i * j}`);
    //         }
    //     }


    // }
    // vurmaCədvəli();



// task9
//     function reqemleriTopla(n) {
//     let sum = 0;
//     while(n>0){
//         sum+=n%10;

//         n=Math.floor(n/10);
//     }
//     return sum;
// }
// console.log(reqemleriTopla(1234));

// Task10
// function check(n){

//     for(let i=2; i<n; i++){
//          if(n%i==0){
//                 console.log("Bu ədəd sadə deyil");
//                  return 0;
//          }
//          else{
//             console.log("Bu ədəd sadədir");
//                return 0;
//          }
//     }
   
// }
// check(7);


// task11
// function complexity(n) {
//        if (n < 2) {
//         return "Mürəkkəb deyil";
//     }
//     for(let i=2;i<n;i++){
//         if(n%i==0){
//             console.log("Bu ədəd murekkebdir");
//             return 0;
//         }
//          else{
//             console.log("Bu ədəd murekkeb deyil");
//                 return 0;
//           }
//     }
// }
// complexity(14);

// task12
// function tekElementIndekslari(arr) {
    
// for(let i=0; i<arr.length; i++){
//     if(arr[i]%2==1){
//         console.log(i);
//     }
// }
// }
// let arr = [10, 15, 22, 33, 40, 51];
// tekElementIndekslari(arr);


// Task13
// function cutElementIndeksleri(arr) {
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]%2==0){
//             console.log(i);
//         }
//     }
// }
// let arr = [10, 15, 22, 33, 40, 51];
// cutElementIndeksleri(arr);

    // task14
    // function average(arr) {
    //     let sum = 0;

    //     for (let i = 0; i < arr.length; i++) {
    //         sum += arr[i];
    //     }

    //     let avg = sum / arr.length;

    //     return Math.round(avg);
    // }
    // let arr = [10, 15, 22, 33, 40, 51];
    // console.log(average(arr)); 
    
    

// Task 15
// function bolunenleriSay(n) {
//     let say = 0;

//     if (n < 50) {
    
//         for (let i = 1; i <= n; i++) {
//             if (i % 3 === 0) say++;
//         }
//         console.log("3-ə bölünənlərin sayı:", say);

//     } else if (n >= 50 && n <= 100) {
       
//         for (let i = 1; i <= n; i++) {
//             if (i % 5 === 0) say++;
//         }
//         console.log("5-ə bölünənlərin sayı:", say);

//     } else {
       
//         for (let i = 1; i <= n; i++) {
//             if (i % 8 === 0) say++;
//         }
//         console.log("8-e bölünənlərin sayı:", say);
//     }
// }


// bolunenleriSay(30);
// bolunenleriSay(75);
// bolunenleriSay(120);

// task16
// function getMonthName(monthNumber) {
//   let month;

//   switch (monthNumber) {
//     case 1:
//       month = "January";
//       break;
//     case 2:
//       month = "February";
//       break;
//     case 3:
//       month = "March";
//       break;
//     case 4:
//       month = "April";
//       break;
//     case 5:
//       month = "May";
//       break;
//     case 6:
//       month = "June";
//       break;
//     case 7:
//       month = "July";
//       break;
//     case 8:
//       month = "August";
//       break;
//     case 9:
//       month = "September";
//       break;
//     case 10:
//       month = "October";
//       break;
//     case 11:
//       month = "November";
//       break;
//     case 12:
//       month = "December";
//       break;
//     default:
//       month = "invalid input";
//   }

//   return month;
// }
// console.log(getMonthName(5)); 
// console.log(getMonthName(12)); 
// console.log(getMonthName(15)); 
// console.log(getMonthName(-1));




// function herfreqem(letter, number) {
//   let result = "";

//   for (let i = 0; i < number; i++) {
//     result += letter;
//   }

//   return result;
// }
// console.log(herfreqem("a", 5));
// console.log(herfreqem("b", 3));
// console.log(herfreqem("c", 7));



// function boyukherf(str) {
//     return str.toUpperCase();
// }
// console.log(boyukherf("asaaa"))



// task19
//  let temp = Number(prompt("Temperaturu daxil edin:"));
// let saat = Number(prompt("Saati daxil edin:"));

// if (temp > 30 && saat >= 12 && saat <= 15) {
//     console.log("Cimarlik geyimi geyinin ve uzmeye gedin.");
// }
// else if (temp >= 20 && temp <= 30 && saat >= 6 && saat < 12) {
//     console.log("Yungul idman geyimi geyinin ve qacisa cixin.");
// }
// else if (temp >= 10 && temp < 20) {
//     console.log("Godekce geyinin ve gezintiye cixin.");
// }
// else if (temp < 10 && saat >= 18 && saat <= 24) {
//     console.log("Qalin palto geyinin ve evde qalin.");
// }
// else {
//     console.log("hec biri");
// }

// task20
// let qiymet=Number(prompt("Qiymet dexil edin:"))
// let fealiyyet=Number(prompt("fealiyyet sahesini sayini daxil edin:"))

// let bonus = 0
// if(qiymet>85 && fealiyyet>3){

// bonus=5;
// }
//   else if(qiymet>70 && qiymet<84 &&  fealiyyet>=2 ){

// bonus=3;
// }

// else if(qiymet >60 && qiymet<69 && fealiyyet>1 ){

//     bonus=2;

// }

// let result=qiymet+bonus;
// if(result>100){
//     result=100;
// }

// console.log( bonus);
// console.log( yekun);