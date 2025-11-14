const array = ['chinh', 'pham', 'duc', 'computer', 'science']

console.log(array.indexOf('pham'))

console.log(array.findIndex(function(item) { // parameter is a function // return index of element 
  return item == 'pham';
}))

console.log(array.find(item => item == 'sciences')) // return element 

console.log(array.includes('computer')) // return booleean if array contain that element

