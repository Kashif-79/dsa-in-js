// kashif reza
// Kashif Reza

function capitalize(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => {
      if (word.length <= 2) {
        return word.toLowerCase();
      }
      return word[0].toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

console.log(capitalize("First leTTeR of EACH Word"));
