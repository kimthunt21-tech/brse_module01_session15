let arr = [];

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
  arr.push(num);
}

let x = Number(prompt("Nhập số nguyên X cần tìm:"));
let found = false;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === x) {
    found = true;
    break;
  }
}

if (found) {
  alert("Number " + x + " is in the array");
} else {
  alert("Number " + x + " is not in the array");
}
