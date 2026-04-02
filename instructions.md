**Objective:** Write a JavaScript exercise to display even numbers between user-specified range (start and end) using a `for loop`, `prompt`, and `parseInt`.

## Exercise

1. Prompt the user to enter the start of the range and assign the input to a variable named `start`. Parse the input as an integer using `parseInt`.

2. Prompt the user to enter the end of the range and assign the input to a variable named `end`. Parse the input as an integer using `parseInt`.

3. Use a `for loop` to iterate through numbers from `start` to `end`.

4. Check if the current number is even by using the modulo operator (`%`).

5. If the current number is even, display the number using proper formatting: `Even Number: [number]`

## Sample Outputs (for `start = 3`, `end = 15`)
```
Even Number: 4
Even Number: 6
Even Number: 8
Even Number: 10
Even Number: 12
Even Number: 14
```

<details>
<summary>Full Code</summary>

```javascript
const start = parseInt(prompt('Enter the start of the range:'));
const end = parseInt(prompt('Enter the end of the range:'));

for (let i = start; i <= end; i++) {
  if (i % 2 === 0) {
    console.log(`Even Number: ${i}`);
  }
}
```
</details>