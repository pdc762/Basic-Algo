function mergeSort(array) {
  if (array.length == 1) {
    return array;
  }

  let middle = array.length / 2;
  let left = array.slice(0, middle);
  let right = array.slice(middle);

  return merge(
    mergeSort(left), mergeSort(right)
  )
}

function merge(left , right) {
  let mergeArray = []
  let leftIndex = 0;
  let rightIndex = 0;


  while (leftIndex < left.length & rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      mergeArray.push(left[leftIndex]);
      leftIndex++
    } else {
      mergeArray.push(right[rightIndex]);
      rightIndex++;
    }

    if (leftIndex == left.length || rightIndex == right.length) {
      if (leftIndex == left.length) {
        for (let i = rightIndex; i < right.length; i++) {
          mergeArray.push(right[i])
        }
      } else {
        for (let i = leftIndex; i < left.length; i++) {
          mergeArray.push(left[i]);
        }
      }
    }
  }
  return mergeArray
}


const array = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];

const arr1 = [4, 2, 1]
console.log(mergeSort(array))