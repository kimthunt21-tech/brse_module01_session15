let arr = ["a", "1", "b", "5", "c", "9", "0", "x", "3"];
let count = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= "0" && arr[i] <= "9") {
    count++;
  }
}

alert("Mảng ký tự: [" + arr.join(", ") + "]\nSố lượng ký tự số trong mảng là: " + count);
