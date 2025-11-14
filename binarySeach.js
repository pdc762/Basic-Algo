function binarySearch(array, value) {
  let middle = Math.floor(array.length / 2)
  console.log(array[middle])

  if (array[middle] == value) {
    //console.log(`value at index ${middle}`)
    console.log('found')
    return true;
  } else if (array[middle] > value & array.length > 1) {
    console.log(array.slice(0, middle))
    binarySearch(array.slice(0, middle), value)
  } else if (array[middle] < value & array.length > 1) {
    console.log(array.slice(middle))
    binarySearch(array.slice(middle), value)  
  } else {
    console.log('not found')
    return false
  }
}


const arr1 = [4,5,6,7,8,9]

console.log(binarySearch(arr1, 10))