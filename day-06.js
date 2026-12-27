//  task 1

const student = {
name: "Riya",
age: 20,
course: "CS",
marks: { html: 80, css: 75, js: 90 },
};
console.log(student.name);
console.log(student.marks.js);
console.log(student["course"]);

delete student.course;
student.city="Pune";
console.log(student);


// task 2

{
  const marks = { html: 80, css: 75, js: 90 };
  let total = 0;
  let count = 0;

  for (const subject in marks) {
    console.log(`${subject}: ${marks[subject]}`);
    total += marks[subject];
    count++;
  }

  const average = total / count;
  console.log(`Total: ${total}`);
  console.log(`Average: ${average.toFixed(2)}`);
}

// task 3


{
  const person = {
    name: "Riya",
    age: 21,
    introduce() {
      return `Hi, I am ${person.name} and I am ${person.age} years old.`;
    },
  };

  console.log(person.introduce());
}


// task 4


{
  const products = [
    { name: "Pen", price: 10, inStock: true },
    { name: "Book", price: 250, inStock: false },
    { name: "Bag", price: 800, inStock: true },
  ];
  const inStockNames = products
    .filter((product) => product.inStock)
    .map((product) => product.name);
  console.log(inStockNames);
  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
  console.log(`Total price: ${totalPrice}`);
  const book = products.find((product) => product.name === "Book");
  console.log(book);
}


// task 5


{
  const text = " Hello JavaScript ";
  const trimmed = text.trim();

  console.log(trimmed);
  console.log(trimmed.toUpperCase());
  console.log(trimmed.length);
  console.log(trimmed.replace("JavaScript", "World"));
  console.log(trimmed.includes("Script"));
  console.log(trimmed.slice(0, 5));
}

// task 6

{
  const sentence = "I love learning JavaScript";
  const words = sentence.split(" ");
  console.log(`Words: ${words.length}`);
  const word = "hello";
  const reversedA = word.split("").reverse().join("");
  console.log(reversedA);
  let reversedB = "";
  for (let i = word.length - 1; i >= 0; i--) {
    reversedB += word[i];
  }
  console.log(reversedB);
}


// task 7

{
  function isPalindrome(text) {
    const cleaned = text.toLowerCase();
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
  }
  console.log(isPalindrome("madam"));
  console.log(isPalindrome("hello"));
  console.log(isPalindrome("Madam"));
}


// task 8

{
  const sentence = "learning js is fun";
  const capitalized = sentence
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

  console.log(capitalized);
}

// bonus

{
  const word = "banana";
  const count = {};

  for (const char of word) {
    count[char] = (count[char] || 0) + 1;
  }

  console.log(count);
}