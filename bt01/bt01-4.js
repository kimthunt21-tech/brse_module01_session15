let input = prompt('Nhập vào chuỗi số ngăn cách nhau bằng dấu phẩy: ');
let arr = input.split(',');
let arrReverse = arr.reverse();

alert("Mảng đảo ngược: " + arrReverse.join(", "));
