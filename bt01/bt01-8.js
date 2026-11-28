let a = [];
let b = [];
let c = [];

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + " của mảng a:"));
  a.push(num);
}

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + " của mảng b:"));
  b.push(num);
}

c = a.concat(b)

alert("Mảng c sau khi nối mảng b và mảng a: \n" + c.join(", "));
