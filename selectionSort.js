const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

function selectionSort(array) {
  let j = 0;
  while (j < array.length) {
    let min = array[j];
    let min_index = j;
    for (let i = j; i < array.length; i++) {
      if (array[i] < min) {
        min = array[i];
        min_index = i;
      }
    }
    array[min_index] = array[j]
    array[j] = min;
    j++
  }
}

function selectionSort2(array) {
  for (let i = 0; i < array.length;i++) {
    let min_index = i;
    for (let j = i; j < array.length; j++) {
      if (array[min_index] > array[j]) {
        min_index = j;
      }
    }
    let temp = array[i];
    array[i] = array[min_index]
    array[min_index] = temp;
  }
}

selectionSort2(numbers)
console.log(numbers)