function fibonacci(index) {
  if (index < 2) {
    return index;
  }
  return fibonacci(index-1) + fibonacci(index-2)
}

function fibonacci2(index) {
  const fib = [0, 1]
  for (let i = 2; i < index + 1; i++) {
    fib[i] = fib[i - 1] + fib[i-2];
  }
  return fib[index];
}

console.log(fibonacci(6))
console.log(fibonacci2(6))