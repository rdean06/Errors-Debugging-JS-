// total
function calculateTotal(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }

  return total;
}

// average
function calculateAverage(numbers) {
  let total = 0;

  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }

  return total / numbers.length;
}

// filter positive
function filterPositive(numbers) {
  let positiveNumbers = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      positiveNumbers.push(numbers[i]);
    }
  }

  return positiveNumbers;
}

// find max
function findMax(numbers) {
  let max = numbers[0];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }

  return max;
}

// test data
const data1 = [1, 2, 3];
const data2 = [4, 5, 6];
const mixed = [-2, -1, 0, 3, 5];

// test
console.log(calculateTotal(data1));
console.log(calculateTotal(data2));

console.log(calculateAverage(data1));
console.log(calculateAverage(data2));

console.log(filterPositive(mixed));

console.log(findMax([1, 8, 3, 10, 2]));