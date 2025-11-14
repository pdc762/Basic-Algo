function insertSort(array) {
  let i = 0;
  while (i < array.length - 1) {
    for (let j = i + 1; j > 0; j--) {
      if (array[j] < array[j - 1]) {
        let temp = array[j];
        array[j] = array[j-1];
        array[j-1] = temp;
      } else {
        break;
      }
    }
    i++;
  }
}

function insertionSort(array) {
  for (let i = 1; i < array.length; i++) {
    if (array[i] < array[0]) {
      array.unshift(array.splice(i, 1)[0]);
    } else {
      for (let j = 1; j < i; j++) {
        if (array[i] < array[j]) {
          array.splice(j, 0 , array.splice(i , 1)[0])
          break;
        }
      }
    }
  }
}

const numbers = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];
insertionSort(numbers)
console.log(numbers)