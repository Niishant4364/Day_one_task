/*
Task 7 – Default Parameters
Write a function sayHello with a parameter name that defaults to "Guest" if not provided. Log the output when called with and without an argument.*/
const sayHello=(name="Guest")=>{
    console.log("hello "+ name) 
}
sayHello();