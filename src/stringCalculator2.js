function add(numbers) {
  if (!numbers) return 0;

  let delimiter = /,|\n/;
  let text = numbers;

  if (numbers.startsWith("//")) {
    const parts = numbers.split("\n");
    delimiter = parts[0].slice(2);
    text = parts[1];
  }
  console.log("text", text);
  return text
    .split(/,|\n|;|sep/)
    .reduce((sum, value) => sum + Number(value), 0);
}

console.log(add("1,2,3"));
console.log(add("1\n2,3"));
console.log(add("//|\n1|2,3"));
