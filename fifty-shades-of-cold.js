import { colors } from './fifty-shades-of-cold.data.js';

export const generateClasses = () => {
  const style = document.createElement('style');
  let cssRules = '';

  colors.forEach((color) => {
    cssRules += `.${color} { background: ${color}; }\n`;
  });

  style.textContent = cssRules;
  document.head.append(style);
};

export const generateColdShades = () => {
  const coldKeywords = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple'];

  colors.forEach((color) => {
    const isCold = coldKeywords.some((keyword) => color.includes(keyword));

    if (isCold) {
      const div = document.createElement('div');
      div.className = color;
      div.textContent = color;
      
      div.onclick = () => choseShade(color);
      
      document.body.append(div);
    }
  });
};

export const choseShade = (shade) => {
  const allDivs = document.querySelectorAll('div');
  
  allDivs.forEach((div) => {
    div.className = shade;
  });
};