const { clearArr, getFirstItem } = require('./debug');
const {
    addToFrontOrBack,
    reverseString,
    newArrayFullOf,
    insertIntoMiddle,
    deleteFromMiddle,
    isRightIndex,
    roundAllNumsDown,
    getAllYCoordinates,
} = require('./from-scratch');
const { uppercaseAll, destructureCoordinates } = require('./modify');
console.log(addToFrontOrBack([5, 6, 7, 8, 9, 10], 14, true))