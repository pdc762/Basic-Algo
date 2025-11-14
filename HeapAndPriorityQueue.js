class PriorityQueue {
  constructor(comparator = (a, b) => a > b) {
    this._heap = [];
    this._comparator = comparator;
  }

  size() {
    return this._heap.length;
  }

  isEmpty() {
    return this.size() === 0;
  }

  peek() {
    return this._heap[0];
  }

  _parent(index) {
    return Math.floor((index-1)/2)
  }

  _left(index) {
    return index * 2 + 1;
  }

  _right(index) {
    return index * 2 + 2;
  }

  swap(index1,index2) {
    let temp = this._heap[index1];
    this._heap[index1] = this._heap[index2];
    this._heap[index2] = temp;
  }

  compare(index1, index2) {
    this._comparator(this._heap[index1], this._heap[index2])
  }

  insert(value) {
    this._heap.push(value);
    let index = this._heap.length - 1;

    while (true) {
      let parentIndex = this._parent(index);
      if (this.compare(index, parentIndex) || index == 0) {
        break;
      }
      if (!this.compare(index, parentIndex)) {
        this.swap(index, parentIndex);
        index = parentIndex;
      }
    }
    return this._heap
  }

  pop() {
    if (this.size() > 1) {
      this.swap(0, this.size() - 1)
    }
    let popValue = this._heap.pop()
    this.sift();
    return popValue;
  }

  sift() {
    let index = 0;
    while ((this._left(index) < this.size() && !this.compare(this._left(index), index)) || (this._right(index) < this.size() && !this.compare(this._right(index), index))) {
      let greaterIndex = this._right(index) < this.size() && this.compare(this._left(index), this._right(index)) ? this._right(index) : this._left(index)
      this.swap(greaterIndex, index)
      index = greaterIndex; 
    }
  }
}

// compare function : (i, j) -> true if i < j

const pq = new PriorityQueue();
pq.insert(10)
pq.insert(7)
pq.insert(15)
pq.insert(18)
pq.insert(4)
pq.insert(21)
pq.pop()
console.log(pq)