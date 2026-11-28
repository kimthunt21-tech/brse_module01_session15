let input = prompt('Nhập vào chuỗi số ngăn cách nhau bằng dấu phẩy: ');
let arr = input.split(',');
let count = 0;

for (let i = 0; i < arr.length; i++) {
  let num = Number(arr[i]);
  if (Number.isInteger(num) && num < 0) {
    count++;
  }
}

alert("Số lượng số nguyên âm trong chuỗi là: " + count);
