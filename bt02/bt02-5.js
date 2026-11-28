let input = prompt("Nhập vào một chuỗi ký tự có chứa dấu -:");
let chars = input.split("");

for (let i = 0; i < chars.length; i++) {
  if (chars[i] === "-") {
    chars[i] = "_";
  }
}

alert("Chuỗi sau khi thay thế kí tự - bằng _: " + chars.join(""));
