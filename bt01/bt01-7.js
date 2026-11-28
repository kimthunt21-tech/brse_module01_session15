let arr = [];

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
  arr.push(num);
}

for (let i = 0; i < arr.length - 1; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] < arr[j]) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }
}

alert("Mảng sau khi sắp xếp giảm dần: " + arr.join(", "));
