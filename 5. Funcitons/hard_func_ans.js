// Hard Question solving...
// Q1. Robust Number Analyzer
const analyzeNumber = (num) => {
    let n = num

    // Handling negative number
    if(n<0){
        n = -n
    }

    let isPositive = num>0
    let isEven = num%2==0

    let digitCount = 0
    let digitSum = 0
    let largestDigit = 0
    let smallestDigit = 9


    // Handling zero
    if(n === 0){
        digitCount = 1
        largestDigit = 0
        smallestDigit = 0
    }
    else{
        while(n>0){
            let digit = n%10
            digitCount++
            digitSum += digit

            if(digit > largestDigit){
                largestDigit = digit
            }

            if(digit < smallestDigit){
                smallestDigit = digit
            }

            n = parseInt(n/10)
        }
    }
    return{
        isPositive,
        isEven,
        digitCount,
        digitSum,
        largestDigit,
        smallestDigit
    }
} 
// console.log(analyzeNumber(-482));
// console.log(analyzeNumber(735));
// console.log(analyzeNumber(0));

// Q2. Second Largest Distinct Element
const secLargest = (arr) => {
    if(arr.length == 0 || arr.length == 1){
        return "No second largest number"
    }

    let largest = -Infinity
    let secLargest = -Infinity 

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > largest){
            secLargest = largest
            largest = arr[i]
        }
        else if(arr[i]<largest && arr[i]>secLargest){
            secLargest = arr[i] 
        }
    }
    if(secLargest === -Infinity){
        return "No second largest number"
    }
    return secLargest
}
console.log(secLargest([-10, 14, 1942, 199]));


