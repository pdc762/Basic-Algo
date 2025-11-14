const array2d = [
   [1,2,3,4,5],
   [6,7,8,9,10],
   [11,12,13,14,15],
   [16,17,18,19,20] 
]

const directions = [
  [-1,0], // up
  [0,1],  // right
  [1,0],  // down 
  [0,-1] // left
]

var traverseDfs = function(matrix) {
  const seen = new Array(matrix.length).fill(0).map(() => new Array(matrix[0].length).fill(false));
  const result = [];
  dfs(matrix, 0, 0, seen, result)
  return result;
}

var dfs = function(matrix, row, col, seen, result) {
  if (row < 0 || col < 0 || row >= matrix.length  || col >= matrix[0].length  || seen[row][col] ) {
    return;
  }
  seen[row][col] = true;
  result.push(matrix[row][col]);
  
  for (let i = 0; i < directions.length; i++) {
    dir = directions[i];
    dfs(matrix, row + dir[0], col + dir[1], seen, result)
  }
}

var traverseBfs = function(matrix, row, col) {
  const seen = new Array(matrix.length).fill(0).map(() => new Array(matrix[0].length).fill(false));
  const result = [];
  const queue = [[row, col]]

  while(queue.length > 0) {
    let current = queue.shift();
    let r = current[0];
    let c = current[1];
    

    if (r < 0 || c < 0 || r >= matrix.length || c >= matrix[0].length || seen[r][c]) {
      continue;
    }

    result.push(matrix[r][c])
    seen[r][c] = true

    for (let i = 0; i < directions.length; i++) {
      let dir = directions[i];
      queue.push([r+dir[0], c+ dir[1]])
    }
  }
  return result;

}

// Time : O(n)
// Space : O(n)
console.log(traverseBfs(array2d, 2, 2))