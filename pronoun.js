function pronoun(str) {
  const pronouns = ['i', 'you', 'he', 'she', 'it', 'they', 'we'];
  const result = {};

  const words = str.toLowerCase().match(/\w+/g) || [];

  words.forEach((word, index) => {
    if (pronouns.includes(word)) {
      if (!result[word]) {
        result[word] = { word: [], count: 0 };
      }

      result[word].count++;

      const nextWord = words[index + 1];
      
      if (nextWord && !pronouns.includes(nextWord)) {
        result[word].word.push(nextWord);
      }
    }
  });

  return result;
}