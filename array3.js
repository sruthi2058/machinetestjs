const sentence = "javascript is an amasing language";

const longest = sentence.split(" ").reduce((a, b) =>
  b.length > a.length ? b : a
);

console.log(longest); 
