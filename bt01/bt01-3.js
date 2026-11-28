let input = prompt('Nhập vào chuỗi số ngăn cách nhau bằng dấu phẩy: ');
let arr = input.split(',');

let max = Number(arr[0]);
let sum = 0;

for (let i = 0; i < arr.length; i++) {
  number = Number(arr[i])
  if (number> max) {
    max = number;
  }
  sum = sum + number;
}

let avg = sum / arr.length;

alert("Giá trị lớn nhất là: " + max + "\nGiá trị trung bình là: " + avg);
