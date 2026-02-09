// remove the vowels from a string
// return the string without vowels
// the character 'y' is NOT a vowel

// 'hello'
// 'hll'
// 'ooo'
// ''
// 'ZZZ'
// 'ZZZ'
// 'hi mom!'
// 'h mm!'

// split the string in newArr
// filter newArr elements for those which are not included in a string containing all vowels 'aeiouAEIOU'
// join the newArr back into a string
// return the string


function vowelRemover(str) {

  let arr = str.split('')
  let vowelsStr = 'aeiouAEIOU'

  let filteredArr = arr.filter( char => !vowelsStr.includes(char) )

  return filteredArr.join('')

}

console.log(vowelRemover('hello'))
console.log(vowelRemover('ooo'))
console.log(vowelRemover('ZZZ'))
