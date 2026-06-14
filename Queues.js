class Queue {
  #items = [];
  enqueue(item) { this.#items.push(item); }
  dequeue() { return this.#items.shift(); }
  front() { return this.#items[0]; }
  isEmpty() { return this.#items.length === 0; }
  get size() { return this.#items.length; }
  clear() { this.#items = []; }
  toString() { return this.#items.join(" <- "); }
}

//Exercise 1 - Print Queue Simulator 

const printJobs = [
  {id: 1, name: "Resume.pdf",  pages: 2 },
  {id: 2, name: "CoverLetter.pdf", pages: 1 },
  {id: 3, name: "Portfolio.pdf", pages: 18 },
  {id: 4, name: "References.pdf", pages: 1 },
  };

function loadPrintQueue(jobs) {
  const queue = new Queue();
  for (const job of jobs) {
    queue.enqueue(job);
  }
  return queue;
}

function processPrintQueue(queue) {
  const printed = [];
  while (!queue.isEmpty()) {
    const job = queue.dequeue();
    printed.push(job.name)
  }
  return printed;
}

function totalPages(jobs) {
  return jobs.reduce((total, job) => total + job.pages, 0);
}

// Exercise 2 - Hot Potato Simulation

function hotPotato(players, numPasses) {
  const queue = new Queue();

  for (const player of players) {
    queue.enqueue(player):
  }

  while (queue.size() > 1) {
    for (let i = 0; i < numPasses; i++) {
      queue.enqueue(queue.dequeue());
    }
    queue.dequeue();
  }

  return queue.dequeue();
}

function hotPotatoLog(players, numPasses) {
  const queue = new Queue();
  const eliminated = [];

  for (const player of players) {
    queue.enqueue(player);
  }

  while (queue.size() > 1) {
    for (let i=0; i < numPasses; i++) {
      queue.enqueue(queue.dequeue());
    }
    eliminated.push(queue.dequeu());
  }

  return {
    winner: queue.dequeue(), eliminated: eliminated
  };
}

// Exercise 3 - Josephus Problem 

function josephus(n, k) {
  const queue = new Queue();

  for (let i = 1; i <= n; i++) {
    queue.enqueue(i);
  }

  while (queue.size() > 1) {
    for (let j = 0; j < k -1; j++) {
      queue.enqueue(queue.dequeue());
    }
    queue.dequeue();
  }
  return queue. dequeue();
}

module.exports = { loadPrintQueue, processPrintQueue, totalPages, hotPotato, hotPotatoLog, josephus };
  
