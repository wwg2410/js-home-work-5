1// let arr = [1,2,3,4,5];

// for ( let i =0 ; i < arr.length ;i++){
//     console.log(arr[i])
// }


//  let num = [1,2,3,4,5];

// let result =0;
// for ( let i =0 ; i < num.length ;i++){
//     console.log(result,  num[i])
//     result = result + num[i]
// }
// console.log(result) 


3// let i = 0

// while(i<3){
//     console.log(`number ${i}`)
//     i++
// }




// let arr = [-2, 7, 9, 5, 8, 1, 12, 15, 17, 3];

// for (let i = 0; i < arr.length; i++) {

//     if (arr[i] > 0 && arr[i] < 10) {
//         console.log(arr[i])
//     }
// }


// let arr= [1,2,3,4,5,6,7,8,9,10,11,12,13];

// for ( let i =0 ; i < arr.length ;i++){
   
//     if (arr[i] % 2===0){
//         console.log(arr[i])
//     }

// }



// let result =1;
// for ( let i =1; i <=100;i++){
//     result = result + i
// }
// console.log(result) 





let arr = ['BMW','Mersedes','Opel','Mazda','FIAT','Ferrari','Reno'];

let toUpperCaseCar =[];

for (let i = 0; i < arr.length; i++) {

    if (arr[i]===arr[i].toUpperCase() ) {
        toUpperCaseCar.push(arr[i])
    }
}

console.log( toUpperCaseCar)


