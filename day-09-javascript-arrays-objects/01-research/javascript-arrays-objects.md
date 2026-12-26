# JavaScript Arrays, Objects and Array Methods

## Arrays
An array stores multiple values in an ordered collection.
Indexes start at 0. The length property gives the number
of elements. Arrays can be updated and passed to functions.

Example:
const names = ["Anu", "Priya", "Arun"];
names[0] = "Meena";

## Basic Array Methods

Method — Purpose — Changes original?

- push() — Add at end — Yes
- unshift() — Add at beginning — Yes
- pop() — Remove last element — Yes
- shift() — Remove first element — Yes
- includes() — Check if value exists — No
- indexOf() — Find first matching index — No
- slice() — Copy a portion — No
- splice() — Add, remove or replace elements — Yes
- join() — Combine elements into a string — No
- toString() — Convert array to a string — No

## Higher-Order Array Methods

Method — Purpose — Changes original?

- forEach() — Run a function for each element — No, by itself
- map() — Create a transformed array — No
- filter() — Create an array of matching elements — No
- find() — Return first matching element — No
- findIndex() — Return first matching index — No
- reduce() — Combine values into one result — No, by itself
- some() — Check if at least one matches — No
- every() — Check if all match — No
- sort() — Sort elements — Yes
- reverse() — Reverse element order — Yes

Callbacks can still change data if explicitly written to do so.

## Objects
An object stores information using key-value pairs.

Example:
const student = { name: "Anu", marks: 85 };
student.name = "Priya";
student["marks"] = 90;
student.department = "CSE";
delete student.department;

A nested object contains another object as a property.
An array of objects stores multiple records, such as
students, employees or products.

## Object Methods
- Object.keys(): returns an array of own enumerable string keys.
- Object.values(): returns an array of their values.
- Object.entries(): returns an array of key-value pairs.

## Additional Concepts
- Arrays are ordered collections; objects organize data by keys.
- Primitive values include strings, numbers, booleans,
  null, undefined, symbols and bigints.
- Arrays and objects are reference values.
- Function arguments are passed by value; for objects,
  the value passed is a reference.
- Use for...of to iterate over array values.
- Use for...in to iterate over enumerable object keys.
- Arrays of objects are useful for product lists, user
  profiles, dashboards and API responses.