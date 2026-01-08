// Problem 1: Reverse a String
const reverseString = (str) => {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  return result;
};
const reverse = reverseString("world");
console.log("reversed", reverse);

// Problem 2: Count Vowels in a String
const vowelsCount = (str) => {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
    }
  }
  return count;
};
const countVowels = vowelsCount("Education");
console.log("vowels", countVowels);

// Problem 3: Check for Palindrome
const palindrome = (str) => {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  if (result === str) {
    return true;
  } else {
    return false;
  }
};
const checkPalindrome = palindrome("madam");
console.log("palindrome", checkPalindrome);

// Problem 4: Find the Maximum Number
const maxNumber = (num) => {
  let max = num[0];
  for (let i = 0; i < num.length; i++) {
    if (num[i] > max) {
      max = num[i];
    }
  }
  return max;
};
const number = [-4, 6, -4, 12, 45, 32, 23];
console.log("max", maxNumber(number));

// Problem 5: Remove Duplicates from an Array
const duplicateNum = (num) => {
  let number = [];
  for (let i = 0; i < num.length; i++) {
    if (!number.includes(num[i])) {
      number.push(num[i]);
    }
  }
  return number;
};
const numbers = [3, 4, 5, 3, 5, 2, 4, 5, 3, 6, 7, 6, 5];
console.log("duplicate", duplicateNum(numbers));

// Problem 6: Sum of All Numbers in an Array
const sumArray = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};
const numb = [1, 2, 3, 4];
console.log("Sum:", sumArray(numb));

// Problem 7: Find Even Numbers in an Array
const findEvenNumbers = (arr) => {
  let evens = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }
  return evens;
};
const num = [1, 2, 3, 4, 5, 6];
console.log("Even numbers:", findEvenNumbers(numbers));

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWords = (str) => {
  const words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i][0].toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
};
console.log(capitalizeWords("hello world"));

// Problem 9: Find the Factorial of a Number
const factorial = (num) => {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
};
console.log(factorial(5));

// Problem 10: PingPong Challenge
const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};
pingPong();
