function mergeSort(array) {
  if (array.length == 1) {
    return array;
  }
  let middle = array.length / 2;
  let left = array.slice(0, middle)
  let right = array.slice(middle)
  //console.log(left);
  //console.log(right)

  return merge(mergeSort(left), mergeSort(right))
}

function merge(left , right) {
  const merge_array = [];
  let leftIndex = 0;
  let rightIndex = 0;
  //console.log(left)
  //console.log(right)
  while (leftIndex < left.length & rightIndex < right.length) {
    


    if (left[leftIndex] < right[rightIndex]) {
      merge_array.push(left[leftIndex]);
      leftIndex++;
    } else {
      merge_array.push(right[rightIndex]);
      rightIndex++;
    }
    if (leftIndex == left.length  || rightIndex == right.length ) {
      if (leftIndex == left.length) {
        for (let i = rightIndex; i < right.length; i++) {
          merge_array.push(right[i])
        }
      } else {
        for (let i = leftIndex; i < left.length; i++) {
          merge_array.push(left[i])
        }
      }
    }
  }

  
  return merge_array;
}

const array = [99, 44, 6, 2, 1, 5, 63, 87, 283, 4, 0];
console.log(mergeSort(array))
//console.log(array)


const arr1 = [1,2,3]
console.log(arr1[3])