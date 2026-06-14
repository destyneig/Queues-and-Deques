class Deque {
  #items = []'
  addFront(item) { this.#items.unshift(item); }
  addRear(item) { this.#items.push(item); }
  removeFront() { return this.#items.shift(); }
  removeRear() { return this.#items.pop(); }
  peekFront()  { return this.#items[0]; }
  peekRear() { return this.#items[this.#items.length - 1]; }
  isEmpty() { return this.#items.length === 0; }
  get size() { return this.#items.length; }
  clear() { this.#items = []; }
  toString() { return this.#items.join(" | "); }
}

//Exercise 4 - Palindrome Checker

function isPalindrome(word) {
  const deque = new Deque();

  const cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");

  for (let char of cleanWord) {
    deque.addRear(char);
  }

  while (deque.size > 1) {
    if (deque.removeFront() !== deque.removeRear()) {
      return false;
    }
  }
  return true;
}

function longestPalindrome(words) {
  let longest = null;

  for (const word of words) {
    if (isPalindrome(word)) {
      if (longest === null || word.length > longest.length) {
        longest = word;
      }
    }
  }
  return longest;
}

// Exercise 5 - Task Scheduler 

class TaskScheduler 
  #deque = new Deque();

  addUrgent(task) {
    this.#deque.addFront(task);
  }
  addRoutine(task) {
    this.#deque.addRear(task);
  }

  processNext() {
    if (this.#deque.isEmpty()) {
      return "no tasks";
    }
    return this.#deque.removeFront();
  }

  processLast() {
    if (this.#deque.isEmpty()) {
      return false;
    }
    return this.#deque.removeRear();
  }

  processAll() {
    const results = [];

    while (!this.#deque.isEmpty()) {
      results.push(this.#deque.removeFront());
    }
    return results;
  }

  peek() { return this.#deque.peekFront(); }
  get size() { return this.#deque.size; }
  toString() { return this.#deque.toString(); }
  }

//Exercise 6 - Sliding Window Maximum

function slidingWindowMax(nums, k) {
  const deque = new Deque();
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    while (!deque.isEmpty() && nums[deque.peekRear()] <= nums[i]) {
      deque.removeRear();
    }
    deque.addRear(i);

    if (deque.peekFront() <= i - k) {
      deque.removeFront();
    }

    if (i >= k-1) {
      result.push(nums[deque.peekFront()]);
    }
  }
  return results;
}

module.exports = { isPalindrome, longestPalindrome, TaskScheduler, slidingWindowMax };
