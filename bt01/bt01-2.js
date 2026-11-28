let arr = [];

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + " (khác nhau):"));
  arr.push(num);
}

let max = arr[0];
let maxIndex = 0;

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
    maxIndex = i;
  }
}

alert("Giá trị lớn nhất là: " + max + "\nVị trí (index) trong mảng là: " + maxIndex);
