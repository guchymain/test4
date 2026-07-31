const users = [
  { name: "mafi", age: 12 },
  { name: "john", age: 15 },
  { name: "timothy", age: 18 },
  { name: "jogodo", age: 25 },
  { name: "guchy", age: 67 },
  { name: "izik", age: 72 }
];
function groupUsers(users) {
  let minors = [];
  let adults = [];
  let seniors = []

  for (let i = 0; i < users.length; i++) {
    const user = users[i];

  if (user.age < 18) {
    minors.push(user);
  } else if (user.age < 60) {
    adults.push(user);
  } else {
    seniors.push(user);
  }
}
return {minors, adults, seniors};
}
console.log(groupUsers(users));

