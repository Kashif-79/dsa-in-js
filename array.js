const arr = [1, 2, 3, 4];
const result = arr.push(3);
// console.log(result);
//  here result is -> 5, which means it return the length of the array.

class myArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  push(item) {
    this.data[this.length] = item;
    this.length++;
    return this.length;
    // so I must return the length  of the array
  }

  get(index) {
    return this.data[index];
  }

  pop() {
    const lastItem = this.data[this.length - 1];
    delete this.data[this.length - 1];
    this.length--;
    return lastItem;
  }

  shift() {
    const firstItem = this.data[0];
    for (let i = 0; i < this.length; i++) {
      this.data[i] = this.data[i + 1];
    }

    delete this.data[this.length - 1];
    this.length--;
    return firstItem;
  }

  deleteByIndex(index) {
    const item = this.data[index];
    for (let i = index; i < this.length - 1; i++) {
      this.data[i] = this.data[i + 1];
    }

    delete this.data[this.length - 1];
    this.length--;
    return item;
  }
}
const myNewArr = new myArray();
myNewArr.push("Akib");
myNewArr.push("Sakib");

// myNewArr.get(0);
// myNewArr.pop();
// console.log(myNewArr.shift());
// console.log(myNewArr);
console.log(myNewArr.deleteByIndex(0));
console.log(myNewArr);
