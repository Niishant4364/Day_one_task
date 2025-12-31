/*Task 2 – let and const Scope
Create a let variable inside a block {} and try to access it outside. Then do the same with a const variable. Observe the errors.*/


const block=()=>{
     
let x=10;
const y=32;

}
console.log(x);
console.log(y);