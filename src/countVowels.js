const countVowels = str =>
  Array.from(str).filter((letter, i, arr) =>
    'aeiouAEIOU'.includes(letter) ||
    ('yY'.includes(letter) && i !== 0 && !'aeiouAEIOU'.includes(arr[i - 1]))
  ).length;

console.log(countVowels('I went to the store today'));

module.exports = countVowels;