class Node {
  constructor(value) {
    this.left = null;
    this.right = null;
    this.value = value;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    let newNode = new Node(value);
    if (this.root == null) {
      this.root = newNode;
    } else {
      let currentNode = this.root;
      while(true) {
        if (value > currentNode.value) {
          if (currentNode.right == null) {
            currentNode.right = newNode;
            return this;
          }
          currentNode = currentNode.right;
        } else if (value < currentNode.value) {
          if (currentNode.left == null) {
            currentNode.left = newNode;
            return this;
          }
          currentNode = currentNode.left;
        }
      }
    }
  }

  lookup(value) {
    let currentNode = this.root;
    while(currentNode != null) {
      if (value == currentNode.value) {
        return currentNode;
      }
      if (value > currentNode.value) {
        currentNode = currentNode.right;
      } else {
        currentNode = currentNode.left;
      }
    }
    return null;
  }

  remove (value) {
    let deleteNode = this.lookup(value);
    let currentNode = deleteNode;
    let parentNode = this.root;
    while (parentNode != null) {
      if (parentNode.right.value == currentNode.value || parentNode.left.value == currentNode.value) {
        break;
      } else if (value < parentNode.value) {
        parentNode = parentNode.left;
      } else {
        parentNode = parentNode.right;
      }
    }
    if (value > this.root.value) {
      if (currentNode.right == null & currentNode.left == null) {
        if (parentNode.value > currentNode.value) {
          parentNode.left = null;
        }
        else {
          parentNode.right = null;
        }
        return this;
      }
      if (currentNode.right != null) {
        parentNode = currentNode;
        currentNode = currentNode.right;
      }
      while (currentNode.left != null) {
        parentNode = currentNode;
        currentNode = currentNode.left;
      }
      if (currentNode.right == null) {
        deleteNode.value = currentNode.value;
        parentNode.right = null;
      } else {
        deleteNode.value = currentNode.value;
        currentNode = currentNode.right;
        parentNode.left = currentNode;
      }
    }
  }

  traverse2(node) {
    if (!node.left & !node.right) {
      return node;
    }
    node = this.traverse2(node.left);
    node = this.traverse2(node.right);
  }

  breathFirstSearch() { // using queue
    let currentNode = this.root;
    let list = [];
    let queue = [];
    queue.push(currentNode);

    while (queue.length > 0) {
      currentNode = queue.shift();
      console.log(currentNode);
      list.push(currentNode.value);
      if (currentNode.left != null) {
        queue.push(currentNode.left)
      }
      if (currentNode.right != null) {
        queue.push(currentNode.right);
      }
    }
    return list;

  }

  breathFirstSearchRecursion(queue, list) {
    if (queue.length == 0) {
      return list
    }

    let currentNode = queue.shift();
    list.push(currentNode.value);

    if (currentNode.left != null) {
      queue.push(currentNode.left);
    }
    if (currentNode.right != null) {
      queue.push(currentNode.right);
    }

    return this.breathFirstSearchRecursion(queue, list)
  }

  depthFirstSearch(node , list) { // Inorder
    let currentNode = node;
    if (currentNode.left != null) {
      this.depthFirstSearch(currentNode.left, list)
    }
    list.push(currentNode.value)
    if (currentNode.right != null) {
      this.depthFirstSearch(currentNode.right, list)
    }
    return list
  }

  depthFirstSearch2(node , list) { // postOrder
    let currentNode = node;
    list.push(currentNode.value)
    if (currentNode.left != null) {
      this.depthFirstSearch2(currentNode.left, list)
    }
    if(currentNode.right != null) {
      this.depthFirstSearch2(currentNode.right, list)
    }
    return list;
  }

  depthFirstSearch3(node , list) {
    let currentNode = node;
    
    if (currentNode.left != null) {
      this.depthFirstSearch3(currentNode.left, list)
    }
    if(currentNode.right != null) {
      this.depthFirstSearch3(currentNode.right, list)
    }
    list.push(currentNode.value)

    return list;
  }
}

const tree = new BinarySearchTree();
tree.insert(9)
tree.insert(4)
tree.insert(6)
tree.insert(20)
tree.insert(170)
tree.insert(15)
tree.insert(1)
//tree.insert(100)
//tree.insert(120)
//tree.remove(20)
//console.log(JSON.stringify(traverse(tree.root)))
//console.log(tree)
//console.log(tree.breathFirstSearch());

//console.log(tree.breathFirstSearchRecursion([tree.root], []))
console.log(tree.depthFirstSearch3(tree.root, []))


//     9
//  4     20
//1  6  15  170

function traverse(node) {
  const tree = { value: node.value };
  tree.left = node.left === null ? null : traverse(node.left);
  tree.right = node.right === null ? null : traverse(node.right);
  return tree;
} 

function traverse3(node) {
  if (node) {
    const left = traverse3(node.left);
    const right = traverse3(node.right);
    return {
      value: node.value,
      [left&&"left"]: left,
      [right&&"right"]: right
    };
  }
}