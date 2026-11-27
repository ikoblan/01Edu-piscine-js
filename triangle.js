function triangle(char, height) {
  if (typeof char !== "string" || char.length === 0) return "";
  if (typeof height !== "number" || height <= 0) return "";

  let result = "";

  for (let i = 1; i <= height; i++) {
    result += char.repeat(i);
    if (i < height) {
      result += "\n"; 
    }
  }

  return result;
}