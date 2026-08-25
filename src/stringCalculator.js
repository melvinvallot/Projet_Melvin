function add(numbers) {
  if (!numbers) return 0;

  //console.log(numbers.split(/,|\n/));

  let delimiter = /[,|\n]/;
  let text = numbers;

  if (numbers.startsWith("//")) {
    const parts = numbers.split("\n");
    delimiter = parts[0].slice(2);
    text = parts[1];
  }

  const nums = text.split(delimiter).map(Number);
  //console.log(nums);

  const negativeNumbers = nums.filter((num) => num < 0);

  //console.log(negativeNumbers);

  if (negativeNumbers.length > 0) {
    throw new Error(`Negatives not allowed : ${negativeNumbers}`);
  }

  return text.split(delimiter).reduce((sum, value) => sum + Number(value), 0);
}

console.log(add("//;\n1;2"));
console.log(add("1\n2,3"));
console.log(add("1\n2"));
console.log(add("//sep\n2sep3"));
console.log(add("//|\n1|-2|-3"));
console.log(add("\n1|2|3"));

//console.log(add("175.2,\n35"));
//console.log(add("//|\n1|2,3"));
