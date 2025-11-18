//   TP :  Introduction au fonctionnel


// --PARTIE 1--

let counter = 0;

// FONCTION PURE
function add(a: number, b: number): number {
  return a + b;
}

// FONCTION IMPURE
function increment(): number {
  counter++;
  return counter;
}

console.log("=== PARTIE 1 ===");
console.log("add(2,3) =", add(2, 3));
console.log("increment() =", increment()); 
console.log("increment() =", increment()); 
console.log();

// --PARTIE 2--

const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  return { ...student, grade: newGrade };
}

console.log("=== PARTIE 2 ===");
console.log("Original student =", student);
console.log("Updated student =", updateGrade(student, 18));
console.log("Student après update =", student); 
console.log();

// --PARTIE 3--

function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;

console.log("=== PARTIE 3 ===");
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1)); // 8
console.log();

// --PARTIE 4--

const numbers = [1, 2, 3, 4, 5, 6];

console.log("=== PARTIE 4 ===");

// 4.1
const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log("4.1 Résultat attendu (24) :", result);

// 4.2
const sum = (list: number[]) =>
  list.reduce((acc, n) => acc + n, 0);

const average = (list: number[]) =>
  list.length ? sum(list) / list.length : 0;

const product = (list: number[]) =>
  list.reduce((acc, n) => acc * n, 1);

console.log("Sum =", sum(numbers));
console.log("Average =", average(numbers));
console.log("Product =", product(numbers));
console.log();

// --PARTIE 5-- 

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

console.log("=== PARTIE 5 ===");

// 5.1
const firstAdult = users.find(u => u.age >= 18);
console.log("Premier adulte :", firstAdult);

// 5.2
const hasMinor = users.some(u => u.age < 18);
const allAbove10 = users.every(u => u.age > 10);

console.log("Au moins un mineur ? ", hasMinor);
console.log("Tous ont +10 ans ? ", allAbove10);

// 5.3 
const names = users.map(u => u.name);
console.log("Noms :", names);
console.log("Alice dedans ?", names.includes("Alice"));
console.log("Eve dedans ?", names.includes("Eve"));

// 5.4 
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap(u => u.hobbies);
console.log("Tous les hobbies :", allHobbies);

// 5.5 
const youngestTwo = [...users]
  .sort((a, b) => a.age - b.age)
  .slice(0, 2);

console.log("2 plus jeunes :", youngestTwo);
console.log();