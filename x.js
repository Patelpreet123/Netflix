// let student={
//     name:"preet",
//     cgpa:9.43,
//     age:21,
//     city:"Bodeli"
// };
// console.log(student);
// student.city="vadodara";
// student.gender="male";
// console.log(student);
// delete student.age;
// console.log(student);

// let n=Math.random();
// n=n*5;
// n=Math.floor(n);
// n=n+1;
// console.log(n);

let n=prompt("Enter max limit:");
while(true){
    let x=prompt("Guess a number:")
    let r=Math.floor((Math.random()*n))+1;
    if(x==r){
        alert("Congo!! you guessed it correct!!");
        break;
    }
}