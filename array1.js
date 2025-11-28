function Duplicates(arr) {
  return new Set(arr).size !== arr.length;
}

console.log(Duplicates([1, 2, 3, 4])); 
console.log(Duplicates([1, 2, 3, 1])); 