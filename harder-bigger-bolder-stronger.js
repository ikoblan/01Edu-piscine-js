export const generateLetters = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  
  for (let i = 1; i <= 120; i++) {
    const div = document.createElement('div');
    
    const randomLetter = letters[Math.floor(Math.random() * letters.length)];
    div.textContent = randomLetter;

    div.style.fontSize = `${10 + i}px`;

    if (i <= 40) {
      div.style.fontWeight = '300';
    } else if (i <= 80) {
      div.style.fontWeight = '400';
    } else {
      div.style.fontWeight = '600';
    }

    document.body.append(div);
  }
};