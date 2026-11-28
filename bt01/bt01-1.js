let arr = [];
let count = 0;

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
  arr.push(num);
}

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= 10) {
    count++;
  }
}

alert("Mảng vừa nhập: [" + arr.join(", ") + "]\nSố lượng phần tử lớn hơn hoặc bằng 10 là: " + count);
