# Longest Palindromic Substring

:::info[Longest Palindromic Substring]
Write a function that, given a string, returns its longest palindromic substring.

A palindrome is defined as a string that's written the same forward and backward. Note that single-character strings are palindromes.

You can assume that there will only be one longest palindromic substring.

Sample Input
string = "abaxyzzyxf"
Sample Output
"xyzzyx"

:::

---

```js title="Solution 1"
// O(n^3) time | O(n) space
function longestPalindromicSubstring(string) {
  let longest = "";
  for (let i = 0; i < string.length; i++) {
    for (let j = i; j < string.length; j++) {
      const substring = string.slice(i, j + 1);
      if (substring.length > longest.length && isPalindrome(substring)) {
        longest = substring;
      }
    }
  }
  return longest;
}

function isPalindrome(string) {
  let leftIndex = 0;
  let rightIndex = string.length - 1;
  while (leftIndex < rightIndex) {
    if (string[leftIndex] !== string[rightIndex]) return false;
    leftIndex++;
    rightIndex--;
  }
  return true;
}
```

```js title="Solution 2"
// O(n^2)
function longestPalindromicSubstring(string) {
  let currentLongest = [0, 1];
  for (let i = 1; i < string.length; i++) {
    const odd = getLongestPalindromeFrom(string, i - 1, i + 1);
    const even = getLongestPalindromeFrom(string, i - 1, i);
    const longest = odd[1] - odd[0] > even[1] - even[0] ? odd : even;
    currentLongest =
      currentLongest[1] - currentLongest[0] > longest[1] - longest[0]
        ? currentLongest
        : longest;
  }
  return string.slice(currentLongest[0], currentLongest[1]);
}

function getLongestPalindromeFrom(string, leftIndex, rightIndex) {
  while (leftIndex >= 0 && rightIndex <= string.length) {
    if (string[leftIndex] !== string[rightIndex]) break;
    leftIndex++;
    rightIndex--;
  }
  return [leftIndex + 1, rightIndex];
}
```
