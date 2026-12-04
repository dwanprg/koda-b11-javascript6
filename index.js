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
