// uyga vazifa

// N_1

// function palindrom(s) {
//   let longest = "";

//   function expand(left, right) {
//     while (left >= 0 && right < s.length && s[left] === s[right]) {
//       left--;
//       right++;
//     }
//     return s.slice(left + 1, right);
//   }

//   for (let i = 0; i < s.length; i++) {
//     let odd = expand(i, i);
//     let even = expand(i, i + 1);

//     if (odd.length > longest.length) longest = odd;
//     if (even.length > longest.length) longest = even;
//   }

//   return longest;
// }

// console.log(palindrom("babad"));

// // N_2

// function rotateArray(arr, n) {
//   return arr.slice(n).concat(arr.slice(0, n));
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2));

// N_3

// function twoSum(arr, target) {
//   let map = {};

//   for (let i = 0; i < arr.length; i++) {
//     let diff = target - arr[i];

//     if (map[diff] !== undefined) {
//       return [map[diff], i];
//     }

//     map[arr[i]] = i;
//   }

//   return [];
// }

// console.log(twoSum([2, 7, 11, 15], 9));

//  N_4

// function isSumEqual(arr, n) {
//   let sum = arr.reduce((acc, num) => acc + num, 0);
//   return sum === n;
// }

// console.log(isSumEqual([2, 4, 1], 7));

// N_5

// function Arrfarqi(arr1, arr2) {
// return [
//   ...arr1.filter((item) => !arr2.includes(item)),
//   ...arr2.filter((item) => !arr1.includes(item)),
// ];
// }

// console.log(Arrfarqi([2, 4, 1], [2, 3, 8]));

// N_6

// function kopuchraydiganelement(arr) {
//   let count = {};
//   let maxCount = 0;
//   let mostFrequent = arr[0];

//   for (let num of arr) {
//     count[num] = (count[num] || 0) + 1;

//     if (count[num] > maxCount) {
//       maxCount = count[num];
//       mostFrequent = num;
//     }
//   }

//   return mostFrequent;
// }

// console.log(kopuchraydiganelement([1, 3, 1, 3, 2, 1]));

// N_7

// function bittagaoshirish(str) {
//   let result = "";

//   for (let char of str) {
//     if (!isNaN(char) && char !== " ") {
//       result += Number(char) + 1;
//     } else {
//       result += char;
//     }
//   }

//   return result;
// }

// console.log(bittagaoshirish("abc123"));

// N_8

// function enguzunortibboruvchi(arr) {
//   let longest = [];
//   let current = [arr[0]];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) {
//       current.push(arr[i]);
//     } else {
//       if (current.length > longest.length) {
//         longest = current;
//       }
//       current = [arr[i]];
//     }
//   }

//   if (current.length > longest.length) {
//     longest = current;
//   }

//   return longest;
// }

// console.log(enguzunortibboruvchi([10, 20, 30, 10, 40, 50, 52, 55, 6]));

// N_9

// function takroriyelementlar(arr) {
// let result = {};

// for (let num of arr) {
//   result[num] = (result[num] || 0) + 1;
// }

// return result;
// }

// console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));

// N_10

// function arryigindisi(matrix) {
// let sum = 0;

// for (let row of matrix) {
//   for (let num of row) {
//     sum += num;
//   }
// }

// return sum;
// }

// console.log(arryigindisi([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));
