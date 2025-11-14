const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

function bubbleSort(array) {
  let j = array.length;
  while (j > 1) {
    for (let i = 0; i < j -1 ; i++) {
      if (array[i] > array[i+1]) {
        let temp = array[i];
        array[i] = array[i+1];
        array[i+1] = temp
      }
    }
    j--; 
  }
}

function bubbleSort2(array) {
  // using nested loop
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      if (array[i] > array[i+1]) {
        let temp = array[i]
        array[i] = array[i+1];
        array[i+1] = temp;
      }
    }
  }
}

bubbleSort(numbers)
console.log(numbers)

bubbleSort2(numbers)
console.log(numbers)