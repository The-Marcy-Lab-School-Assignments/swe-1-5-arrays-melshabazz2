const uppercaseAll = (...words) => {
  let newArray = []
  for (let word of words) {
    newArray.push(word.toUpperCase());
  }
  // for (let i = 0; i < words.length; i++) {
  //   newArray.push(words[i].toUpperCase());
  // }
  return newArray;
};

const destructureCoordinates = (coordinates) => {
  const [x, y] = (coordinates)
  return `X is: ${x}, Y is: ${y}`; // no touching this line!
};

module.exports = {
  uppercaseAll,
  destructureCoordinates,
};
