const defaultCurry = (obj1) => (obj2) => {
  return { ...obj1, ...obj2 };
};

const mapCurry = (callback) => (obj) => {
  return Object.fromEntries(
    Object.entries(obj).map((entry) => callback(entry))
  );
};

const reduceCurry = (callback) => (obj, initialValue) => {
  return Object.entries(obj).reduce(
    (acc, entry) => callback(acc, entry),
    initialValue
  );
};

const filterCurry = (callback) => (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter((entry) => callback(entry))
  );
};


const reduceScore = (personnel, initialValue = 0) => {
  return reduceCurry((acc, [_, person]) => {
    return person.isForceUser 
      ? acc + person.pilotingScore + person.shootingScore 
      : acc;
  })(personnel, initialValue);
};

const filterForce = (personnel) => {
  return filterCurry(([_, person]) => {
    return person.isForceUser && person.shootingScore >= 80;
  })(personnel);
};

const mapAverage = (personnel) => {
  return mapCurry(([name, person]) => {
    const averageScore = (person.pilotingScore + person.shootingScore) / 2;
    return [
      name,
      { ...person, averageScore }
    ];
  })(personnel);
};