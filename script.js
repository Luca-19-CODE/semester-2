let test = "";

let fruits = {"apple", "orange", "cherry", "pear", "grapes"};

fruits.forEach(listFunction);

document.getElementById('list').innerHTML = text;

function listfunction(item, index){
    text += index + ": " + items + "<br>";
}

let numbers = [65, 8, 43, 56, 23, 12, 89, 97];
let newNumbers = numbers.map(changeNumbers);

function changeNumbers(num){
    return num * 10;
}

console.log(numbers);
console.log(newNumbers)
console.log(newNumbers[2]);


let mixedNumbers = [23, 58, 34, 97, 2041, 488];

let evenNumbers = mixedNumbers.filter(num => num % 2 === 0);

console.log(evenNumbers);

let found = mixedNumbers.find(num => num > 25);

console.log(found);

let itemPrices = [134, 56, 78, 47];

let finalPrice = itemPrices.reduce(cartTotal);

function cartTotal(total, iten){
    return total + item;
}

console.log(finalPrice);

let allAges = [1, 30, 39, 10, 13];

let isALLAdults = allAges.every(age => age > 17);
console.log(isALLAdults);

let atLeastOneAdult = allAges.some(age => age > 17);

let nestedArray = [23, 45, 67,[89, 90]];

console.log(nestedArray[3]);
console.log(nestedArray[3][0]);

let flattenedArray = nestedArray.flat();

console.log(flattenedArray);
console.log(flattenedArray[3]);