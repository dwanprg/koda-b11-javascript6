//data menu
let menu = [
  { name: "Puas Duo 1", price: 129000 },
  { name: "Puas Duo 2", price: 140000 },
  { name: "Puas Duo 3", price: 137000 },
  { name: "Paket Hemat", price: 100000 },
];
let method = ["some", "filter", "find", "at"];
const numbers = [10, 2, 3, 4, 5];
const now = new Date();

//BUILT-IN METHOD =======================================

// 1.Method at()
console.log("1. Method at()");
console.log(menu.at(3));
console.log(menu.at(-1));

// 2.Method filter()
console.log("\n2. Method filter()");
console.log(menu.filter((menu) => menu.price > 130000));

// 3.Method find()
console.log("\n3. Method find()");
console.log(menu.find((menu) => menu.price > 130000));

// 4.Method forEach()
console.log("\n4. Method forEach()");
menu.forEach((item) => console.log(item));

// 5.Method map()
console.log("\n5. Method map()");
console.log(menu.map((menu) => menu.price * 2));

// 6.Method slice()
console.log("\n6. Method slice()");
console.log(menu.slice(1, 4));

// 7.Method sort()
console.log("\n7. Method sort()");
console.log(method.sort());

// 8.Method splice()
console.log("\n8. Method splice()");
method.splice(3, 0, "splice");
console.log(method);

// 9.Method toLocaleString()
console.log("\n9. Method toLocaleString()");
console.log(now.toLocaleString("id-iD"));

// 10.Method toReversed()
console.log("\n10. Method toReversed()");
console.log(method.toReversed());

// 11.Method toSorted()
console.log("\n11. Method toSorted()");
console.log(method.toSorted());

// 12.Method toString()
console.log("\n12. Method toString()");
console.log(now.toString());

// 13.Method tounShift()
console.log("\n13. Method tounShift()");
console.log(method.unshift("unshift"));

// 14.Method from()
console.log("\n14. Method from()");
console.log(Array.from("alwan"));

// 15.Method isArray()
console.log("\n15. Method isArray()");
console.log(Array.isArray(method));

// 16.Method of()
console.log("\n16. Method of()");
console.log(Array.of("foo", 2, "bar", true));

// 17.Method concat()
console.log("\n17. Method concat()");
console.log(method.concat(numbers));

// 18.Method copyWithin()
console.log("\n18. Method copyWithin()");
console.log(numbers.copyWithin(3, 1, 3));

// 19.Method entries()
console.log("\n19. Method entries()");
const check = numbers.entries();
console.log(check.next().value);

// 20.Method fill()
console.log("\n20. Method fill()");
console.log(method.fill(0, 1, 3));

// 21.Method join()
console.log("\n21. Method join()");
console.log(numbers.join());

// 22.Method pop()
console.log("\n22. Method pop()");
console.log(method.pop());

//BUILT-IN FUNCTION =======================================

// BUILT-IN FUNCTION & FUNCTION PROPERTIES ===========================

// 1. Function eval)()
console.log("\n1. Function eval");
console.log(eval("10 + 2"));

// 2. Function parseInt()
console.log("\n2. Function parseInt");
console.log(parseInt("987"));

// 3. Function decodeURI()
console.log("\n3. Function decodeURI()");
const uri = "https://google.com/";
console.log(decodeURI(uri));

// 4. Function isNaN()
console.log("\n4. Function isNaN()");
function test(x) {
  if (isNaN(x)) {
    return "Not a Number!";
  }
  return x * 100;
}
console.log(test("100a"));

// 5. Function isFinite()
console.log("\n5. Function isFinite()");
function tes(y) {
  if (isFinite(100 / y)) {
    return "Number is NOT Infinity.";
  }
  return "Number is Infinity!";
}
console.log(tes(0));

//======================================================================================

//data menu
let menu = [
  { name: "Puas Duo 1", price: 129000 },
  { name: "Puas Duo 2", price: 140000 },
  { name: "Puas Duo 3", price: 137000 },
  { name: "Paket Hemat", price: 100000 },
];
//mencari menu sesuai harga menggunakan built-in method dan function
function searchMenu(data, search) {
  const checkMenu = data.some(function (item) {
    return item.price > search;
  });
  if (!checkMenu) {
    return "Maaf, tidak ada menu di atas Rp. " + search;
  }
  let result = data
    .filter(function (item) {
      return item.price > search;
    })
    .map(function (item) {
      return "- " + item.name + " (Rp. " + item.price + ")";
    })
    .join("\n");
  return result;
}
//mencari menu sesuai harga secara manual
function searchMenuManual(data, search) {
  let result = "";
  let checkMenu = false;
  for (let x = 0; x < data.length; x++) {
    let item = data[x];

    if (item.price > search) {
      checkMenu = true;
      if (result !== "") {
        result += "\n";
      }
      result += "- " + item.name + " (Rp. " + item.price + ")";
    }
  }
  if (!checkMenu) {
    return "Maaf, tidak ada menu di atas Rp. " + search;
  }
  return result;
}

console.log(
  "=========== Mencari Menu menggunakan built-in method dan function",
);
console.log(searchMenu(menu, 130000));
console.log("=========== Mencari Menu Secara Manual");
console.log(searchMenuManual(menu, 150000));
