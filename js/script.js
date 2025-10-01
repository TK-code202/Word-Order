// Utility Logic
function removePunctuation(text) {
    const punctuationMarks = ['.', ',', ';', ':', '!', '?', '-', '_', '"', '(', ')', '[', ']', '{', '}', '<', '>', "'", "@", "#", "%"];
    const characters = text.split('');
  
    const filteredCharacters = characters.filter(function(char) { return !punctuationMarks.includes(char)
     });
  
    const textResult = filteredCharacters.join('');
  
    // return spaceEliminator(textResult);
    return textResult;
  }


// Businness Logic



// function gatherWords(text) {
//     if (text.trim().length === 0) {
//         return 0;
//       }

//       const wordArray = text.toLowerCase().trim().split(" ");
//       const specialWords =  [];
//       wordArray.forEach(function(word) {
//         if (word.length >= 4 ) {
//             specialWords.push(word);
//         }
//             });

//             let wordCount = [];
//             specialWords.forEach(function(element) {
//                 if (specialWords.includes(element)) {
//                     wordCount++;
//                   }
//             });

//             return specialWords + " " + wordCount;
  
    
// }

function wordFreqMap(str) {
    if (str.trim().length === 0) {
        return 0;
      }

    const text = removePunctuation(str); 
    const words = text.toLowerCase().trim().split(/\s+/);
//     The split() method divides the string into an array of substrings based on a specified delimiter.
// Here, the delimiter is a regular expression /\s+/.
// \s matches any whitespace character (spaces, tabs, line breaks).
// The + means "one or more of the preceding element." So, \s+ matches one or more whitespace characters in a row.
// This means that the string will be split into words wherever there is one or more whitespace character. For example, if the processed text is "hello world", it will split into ["hello", "world"].

    // Create a Map to Store Word Frequencies
    const freq = new Map();

    // Iterate Through the Array of Words
    words.forEach(word => {
        freq.set(word, (freq.get(word) || 0) + 1);
    });

    return freq;
}


function sortMostCommonWords(map1) {
    const newMap = Array.from(map1).sort((a, b) => b[1] - a[1]);
    return newMap;
}

function outputMostCommonWords (array) {
    const newArray = array.splice(0, 3);
    let output = '<ul>';
    newArray.forEach(function(arr) {
       output += '<li>' + arr[0] + ': ' + arr[1] + '</li>'; 
    });

    return output + '</ul>';
}

// freq.get(word) retrieves the current count of the word from the Map. If the word is not yet in the Map, get will return undefined.
// The expression (freq.get(word) || 0) uses the logical OR operator (||). If freq.get(word) returns undefined, it defaults to 0. This ensures that we start counting from 0 if the word hasn’t been encountered before.
// We then add 1 to this count to reflect that we’ve found another occurrence of the word.




// Array.from(map1) This converts the map object into an array of arrays.

// const newMap = Array.from(map1).sort((a, b) => b[1] - a[1]);
// sorts the map from left to right in descending order

// const str = "geeks for geeks is for geeks";
// console.log(wordFreqMap(str));


// function specialWordsCounter(text)

// UI Logic
$(document).ready(function() {
    $("#formOne").submit(function(event) {
        const passage = $("#text-input").val();

        const frequency = wordFreqMap(passage);
        const sortedWords = sortMostCommonWords(frequency);
        const result = outputMostCommonWords(sortedWords);

        $("div#output").html(result);

        event.preventDefault();
    });
});