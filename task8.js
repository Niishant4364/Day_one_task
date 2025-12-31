/*Task 8 – Rest Operator (Sum of Numbers)
Write a function sumAll using the rest operator (...numbers) that calculates the sum of any number of inputs. Test with 1, 2, 3, 4.*/

const sumAll=(...numbers)=>{
    let count=0;
    for(let i=0;i<=numbers.length-1;i++){
        count+=numbers[i];
        
    }
    return count;
}
console.log(sumAll(1,2,3,4))
