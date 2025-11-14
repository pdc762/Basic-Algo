const arr = [3,4,3,3,5,2,1,5,4]

function counting(arr) {
  const count = new Array(6).fill(0)

  for (let i = 0; i < arr.length; i++) {
    count[arr[i]]++;
  }

  for (let i = 1; i < count.length; i++) {
    count[i] = count[i] + count[i-1]
  }
  return count
}

function countingSort(arr, count) {
  const sort_array = new Array(arr.length)
  for (let i = 0; i < arr.length; i++) {
    sort_array[count[arr[i]]-1] = arr[i]
    count[arr[i]]--
  }
  return sort_array
}

const count = counting(arr)
console.log(countingSort(arr, count))
