const countVowels = require('../src/countVowels');

describe("counts the vowels in a string", () => {
    test("returns the number of vowels in a string", () => {
        expect(countVowels('meow mix')).toBe(3);
    });
});
describe("counts upper and lower case vowels", () => {
    test("returns the number of vowels including upper and lower case", () => {
        expect(countVowels('Aspen')).toBe(2);
    });
});
describe("counts y as a vowel sometimes", () => {
    test("returns the number of vowels and y when it doesn't make a yuh sound", () => {
        expect(countVowels('happy')).toBe(2);
    });
});

