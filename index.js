// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const start = parseInt(prompt('Enter the start of the range: '));
const end = parseInt(prompt('Enter the end of the range: '));

for (let i = start; i <= end; i++) {
  if (i % 2 === 0) {
    console.log(`Even Number: ${i}`);
  }
}
