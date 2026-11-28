let input = prompt('Nhập vào mảng kí tự ngăn cách nhau bằng dấu phẩy: ');
let arr = input.split(',');

let reversed = arr.reverse();
let reversed_string = reversed.join("")

alert("Chuỗi sau khi đảo ngược: " + reversed_string);
