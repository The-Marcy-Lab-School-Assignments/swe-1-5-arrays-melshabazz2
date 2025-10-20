const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront) {
    arr.unshift(value)
  }
  else {
    arr.push(value)
  }
  return arr
};

const reverseString = (string) => {
  const array = string.split('')
  const reverse = array.reverse()
  const join = reverse.join('')
  return join
};

const newArrayFullOf = (value, numOfValue) => {
  // Creates an empty array with any length of elements
  const arr = new Array(numOfValue)
  // Gives the value to each element in the array 
  return arr.fill(value)
};

const insertIntoMiddle = (arr, value) => {
  const midNumber = Math.floor(arr.length / 2)
  arr.splice(midNumber, 0, value)
};
console.log()

const deleteFromMiddle = (arr) => {
  const deleteNumber = Math.floor(arr.length / 2)
  arr.splice(deleteNumber, 1)
};

const isRightIndex = (arr, value, index) => {
  return (arr.at(index) === value) ? true : false
};

const roundAllNumsDown = (arr) => {
  let roundedArray = arr.map(num => Math.floor(num))
  return roundedArray
};

const getAllYCoordinates = (arrOfCoords) => {
  let newArray = arrOfCoords.map(cord => cord[1])
  return newArray
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
