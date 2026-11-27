export const compose = () => {
  window.addEventListener('keydown', (event) => {
    const key = event.key;

    if (/^[a-z]$/.test(key)) {
      const note = document.createElement('div');
      note.className = 'note';
      note.textContent = key;

      const alphabetIndex = key.charCodeAt(0) - 97; 
      const hue = Math.floor(alphabetIndex * (360 / 26));
      
      note.style.backgroundColor = `hsl(${hue}, 70%, 60%)`;

      document.body.append(note);
    } 

    else if (key === 'Backspace') {
      const notes = document.querySelectorAll('.note');
      if (notes.length > 0) {
        notes[notes.length - 1].remove();
      }
    } 

    else if (key === 'Escape') {
      const notes = document.querySelectorAll('.note');
      notes.forEach(note => note.remove());
    }
  });
};