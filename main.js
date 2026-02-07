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

// declare a variable, an array containing strings of individual vowels
//  ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']
//  split the string into an array
// declare a variable, empty array
// loop through the array
  // comparing the current letter of the array with our array of vowels. if the current letter is NOT a vowel, push it to new array
// end loop
// join the new array into a string
// return that string

function vowelRemover(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']

  let splitStr = str.split('')
  // console.log(splitStr)

  let newArr = []

  for (let i = 0; i < splitStr.length; i++) {
    if (!vowels.includes(splitStr[i])) {
      newArr.push(splitStr[i])
    }
  }

  return newArr.join('')
}

console.log(vowelRemover('hello'))
console.log(vowelRemover('ooo'))
console.log(vowelRemover('ZZZ'))
