// ------------- reverse string

//  using reverse()

function reverseStr(str) {
  const reversed = str.split("").reverse().join("");
  return reversed;
}
// console.log(reverseStr("AKIB"));

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }
  return reversed;
}
const str1 = "Akib";
console.log(reverseString(str1));

//--------------- reverse array

// using loops
function reverseArray(arr) {
  let newArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
  }
  return newArr;
}
// console.log(reverseArray(arr1));

// using reverse()
const arr1 = [1, 2, 3];
const reverse = [...arr1].reverse();
// console.log(reverse);
