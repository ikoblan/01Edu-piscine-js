const filterShortStateName = (states) => {
  return states.filter(state => state.length < 7);
};

const filterStartVowel = (states) => {
  return states.filter(state =>
    /^[aeiou]/i.test(state)
  );
};

const filter5Vowels = (states) => {
  return states.filter(state => {
    const vowels = state.match(/[aeiou]/gi);
    return vowels && vowels.length >= 5;
  });
};

const filter1DistinctVowel = (states) => {
  return states.filter(state => {
    const vowels = state.toLowerCase().match(/[aeiou]/g);
    if (!vowels) return false;
    const distinct = [...new Set(vowels)];
    return distinct.length === 1;
  });
};

const multiFilter = (arr) => {
  return arr.filter(item => {
    const capitalCondition = item.capital.length >= 8;
    const nameCondition = !/^[aeiou]/i.test(item.name);
    const tagCondition = /[aeiou]/i.test(item.tag);
    const regionCondition = item.region !== "South";

    return capitalCondition &&
           nameCondition &&
           tagCondition &&
           regionCondition;
  });
};