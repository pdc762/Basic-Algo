function reverse(string) {
  if (string == '') {
    return ''
  }
  else {
    return reverse(string.substr(1)) + string.charAt(0)
  }
}

function reverse2(string) {
  let arr = string.split('')
  let revers = []
  //for (let i = string.length - 1; i >= 0; i--) {
  //  revers.push(arr[i])
  //}

  while (arr.length != 0) {
    revers.push(arr.pop())
  }
  return revers.join('')
}

console.log(reverse2('helllo'))