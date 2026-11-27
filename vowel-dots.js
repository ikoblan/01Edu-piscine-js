const vowels = /[aeiouAEIOU]/g;

function vowelDots(str) {
  return str.replace(vowels, (match) => match + '.');
}

console.log(vowels.test('a')); 
console.log(vowels.test('c')); 