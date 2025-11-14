function factorial(num) {  //o(n)
  if (num < 1) {
    return 1;
  }
  return num * factorial(num -1);
}

function factorial2(num) { //O(n)
  let total = 1;
  for (let i = num; i > 0; i--) {
    total *= i;
  }
  return total;
}

console.log(factorial(7))
console.log(factorial2(7))